// Cloudflare Worker for sonykundesign.com
// - POST /api/contact: sends the form to the n8n lead workflow (lead sheet, notice to Sony, auto-reply);
//   if n8n fails, emails every field to Sony via Resend instead (spam-filtered)
// - Everything else: static assets from dist/ (pre-rendered pages + SPA fallback)
// - Doubtful submissions (no valid Turnstile token, website that isn't an address, very old form) skip n8n,
//   so no auto-reply goes out: Sony gets an email marked 疑似垃圾 instead, in case it is a real person
// Secrets: RESEND_API_KEY (Resend, sending domain send.sonykundesign.com), TURNSTILE_SECRET_KEY

import { isWebsiteUrl } from "../src/lib/websiteUrl";

interface Env {
  ASSETS: { fetch: (req: Request | string) => Promise<Response> };
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
}

const TO = "sony@bluluma.com";
const FROM = "Sonykun Design Website <noreply@send.sonykundesign.com>";
const SITE = "Sonykun Design";
import { replyLang } from "./reply-lang";

const N8N_LEAD_WEBHOOK = "https://n8n-production-69d1bdd4.up.railway.app/webhook/lead?brand=Sonykun";
const N8N_TIMEOUT_MS = 8000;
const PLATFORM_HOST = /(^|\.)(lovable\.app|workers\.dev|pages\.dev|netlify\.app)$/i;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

const MIN_FILL_MS = 3000;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;

// Random-string names like "rlqSkDcAEwXpMUSoImD"
function looksLikeGibberish(name: string): boolean {
  const n = name.trim();
  if (!n || /\s/.test(n) || n.length < 10) return false;
  const innerCaps = (n.slice(1).match(/[A-Z]/g) || []).length;
  const vowels = (n.match(/[aeiouAEIOU]/g) || []).length;
  return innerCaps >= 2 || vowels / n.length < 0.2;
}

function spamReason(f: Record<string, string>): string | null {
  if (f._gotcha || f["bot-field"] || f.website_hp) return "honeypot";
  const t = Number(f._t);
  if (!t) return "no_timestamp";
  if (Date.now() - t < MIN_FILL_MS) return "too_fast";
  const name = f.name || [f.firstName, f.lastName].filter(Boolean).join(" ");
  if (looksLikeGibberish(name)) return "gibberish_name";
  return null;
}

/** Possibly a bot, possibly a person: why, in Chinese, for the email to Sony. */
async function doubtReason(req: Request, env: Env, f: Record<string, string>, token: string): Promise<string | null> {
  if (f.website_url && !isWebsiteUrl(f.website_url)) return "網站欄位不是網址";
  if (Date.now() - Number(f._t) > MAX_FORM_AGE_MS) return "表單開了超過 24 小時才送出";
  if (!env.TURNSTILE_SECRET_KEY) return null;
  if (!token) return "沒有通過機器人檢查（沒有驗證碼）";
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: req.headers.get("cf-connecting-ip") || undefined }),
      signal: AbortSignal.timeout(5000),
    });
    const out = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (out.success) return null;
    const codes = out["error-codes"] ?? [];
    console.error("Turnstile rejected", codes.join(","));
    // Our own setup or Cloudflare is at fault, not the visitor: let the lead through.
    if (codes.some((c) => c === "internal-error" || c.endsWith("-input-secret"))) return null;
    return "沒有通過機器人檢查";
  } catch (err) {
    console.error("Turnstile unavailable", err);
    return null;
  }
}

/** True only when n8n accepted the lead. Never throws, so the caller can fall back to email. */
async function sendToN8n(req: Request, fields: Record<string, string>, name: string, email: string): Promise<boolean> {
  const core = new Set(["name", "firstName", "lastName", "email", "phone", "message", "source", "website_hp", "bot-field"]);
  const extras = Object.entries(fields)
    .filter(([k, v]) => v && !core.has(k) && !k.startsWith("_"))
    .map(([k, v]) => `${k}: ${v}`);
  const message = [...extras, fields.message].filter(Boolean).join("\n").slice(0, 10000);
  try {
    const res = await fetch(N8N_LEAD_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone: fields.phone || "", message, page: fields.source || req.headers.get("referer") || "",
        lang: replyLang(req.headers.get("referer") || "", fields.message || "", name, req.headers.get("accept-language") || "") }),
      signal: AbortSignal.timeout(N8N_TIMEOUT_MS),
    });
    if (!res.ok) console.error("n8n lead webhook failed", res.status);
    return res.ok;
  } catch (err) {
    console.error("n8n lead webhook error", err);
    return false;
  }
}

async function handleContact(req: Request, env: Env): Promise<Response> {
  if (req.method !== "POST") return json(405, { ok: false });

  const fields: Record<string, string> = {};
  try {
    if ((req.headers.get("content-type") || "").includes("application/json")) {
      for (const [k, v] of Object.entries((await req.json()) as Record<string, unknown>)) fields[k] = String(v ?? "");
    } else {
      for (const [k, v] of (await req.formData()).entries()) if (typeof v === "string") fields[k] = fields[k] ? `${fields[k]}, ${v}` : v;
    }
  } catch {
    return json(400, { ok: false, error: "invalid_body" });
  }

  const reason = spamReason(fields);
  if (reason) {
    console.log("Blocked spam submission:", reason, (fields.name || "").slice(0, 40), (fields.email || "").slice(0, 60));
    return json(200, { ok: true });
  }

  const token = fields["cf-turnstile-response"] || "";
  delete fields["cf-turnstile-response"];
  const doubt = await doubtReason(req, env, fields, token);
  if (doubt) console.log("Doubtful submission:", doubt);

  const email = (fields.email || "").trim();
  const name = (fields.name || [fields.firstName, fields.lastName].filter(Boolean).join(" ") || "Website visitor").trim();
  // Primary path, same as netlify/functions/contact.mts and bluluma.com. The n8n step was missed
  // when the site moved from Netlify to this Worker.
  if (!doubt && await sendToN8n(req, fields, name, email)) return json(200, { ok: true });

  if (!env.RESEND_API_KEY) return json(500, { ok: false, error: "not_configured" });
  const rows = Object.entries(fields)
    .filter(([k, v]) => v && !k.startsWith("_") && k !== "website_hp")
    .map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;font-weight:bold;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v.slice(0, 5000))}</td></tr>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      ...(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? { reply_to: email } : {}),
      subject: doubt ? `疑似垃圾｜Sonykun｜${name.slice(0, 80)}` : `New inquiry from ${name.slice(0, 80)} — ${SITE}`,
      html: `<div style="font-family:Arial,sans-serif;color:#222"><h2>New website inquiry — ${SITE}</h2>${doubt ? `<p><b>疑似垃圾：${doubt}。</b>系統沒有自動回信。如果看起來是真客人，直接回這封信就會寄給對方。</p>` : ""}<table>${rows}</table></div>`,
    }),
  });
  if (!res.ok) {
    console.error("Resend failed", res.status, await res.text());
    return json(502, { ok: false, error: "delivery_failed" });
  }
  return json(200, { ok: true });
}

const APEX = "sonykundesign.com";

/** Mia AI receptionist: short link for the post-call details form, proxied to n8n (was in netlify.toml). */
const DETAILS: Record<string, string> = {
  "/details": "https://n8n-production-69d1bdd4.up.railway.app/webhook/sonykun-details",
  "/details/submit": "https://n8n-production-69d1bdd4.up.railway.app/webhook/sonykun-details-submit",
};

async function proxyDetails(req: Request, url: URL, target: string): Promise<Response> {
  const hasBody = req.method !== "GET" && req.method !== "HEAD";
  const headers = new Headers();
  for (const h of ["content-type", "accept", "accept-language"]) {
    const v = req.headers.get(h);
    if (v) headers.set(h, v);
  }
  try {
    const res = await fetch(target + url.search, {
      method: req.method,
      headers,
      body: hasBody ? await req.arrayBuffer() : undefined,
      redirect: "manual",
    });
    const out = new Headers(res.headers);
    out.set("X-Robots-Tag", "noindex, nofollow");
    out.set("Cache-Control", "no-store");
    return new Response(res.body, { status: res.status, headers: out });
  } catch {
    return new Response("The form is temporarily unavailable. Please call or text 604-262-1168.", { status: 502, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
}

/** One address only (https, no www), plus the old WordPress URLs that netlify.toml used to redirect. */
function redirectTo(req: Request, url: URL): string | null {
  if (req.method !== "GET" && req.method !== "HEAD") return null;
  if (url.hostname === `www.${APEX}` || (url.hostname === APEX && url.protocol === "http:"))
    return `https://${APEX}${url.pathname}${url.search}`;
  if (/^\/(portfolio_page|category|tag)(\/|$)/.test(url.pathname)) return `${url.origin}/portfolio`;
  if (/^\/20(1\d|2[0-5])(\/|$)/.test(url.pathname)) return `${url.origin}/`;
  return null;
}

/** Client-side routes without their own HTML file (see AnimatedRoutes.tsx). Anything else is a real 404. */
const CLIENT_ROUTE = /^(\/zh|\/zh-cn)?(\/(work|portfolio|case-study)(\/.*)?|\/craigslist|\/thank-you)?\/?$/;

/** Temporary *.workers.dev host: keep it out of Google. Custom domain stays indexable. */
function withHeaders(req: Request, res: Response): Response {
  const host = new URL(req.url).hostname.replace(/\.$/, "");
  const headers = new Headers(res.headers);
  headers.set("Strict-Transport-Security", "max-age=31536000");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Content-Security-Policy", "frame-ancestors 'self'");
  if (PLATFORM_HOST.test(host)) headers.set("X-Robots-Tag", "noindex, nofollow");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);

    if (url.pathname === "/api/contact" || url.pathname === "/.netlify/functions/contact") {
      return handleContact(req, env);
    }

    const to = redirectTo(req, url);
    if (to) return new Response(null, { status: 301, headers: { Location: to } });

    const details = DETAILS[url.pathname.replace(/\/$/, "")];
    if (details) return proxyDetails(req, url, details);

    // Static files and pre-rendered pages (/pricing -> pricing.html, /zh/pricing -> zh/pricing.html).
    let res = await env.ASSETS.fetch(req);

    // SPA fallback for client-side routes (e.g. /portfolio/<slug>, /portfolio/<cat>/page/2).
    if (res.status === 404 && (req.method === "GET" || req.method === "HEAD") && !/\.[a-z0-9]+$/i.test(url.pathname)) {
      const under = (pre: string) => url.pathname === pre || url.pathname.startsWith(`${pre}/`);
      const shellPath = under("/zh-cn") ? "/zh-cn" : under("/zh") ? "/zh" : "/";
      const shell = await env.ASSETS.fetch(new Request(new URL(shellPath, url), req));
      res = new Response(shell.body, { status: CLIENT_ROUTE.test(url.pathname) ? 200 : 404, headers: shell.headers });
    }

    return withHeaders(req, res);
  },
};
