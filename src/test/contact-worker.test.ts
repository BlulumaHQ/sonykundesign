// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import worker from "../../worker/index";

// Every outgoing request is faked: nothing here reaches n8n or Resend.
const calls: { url: string; body: Record<string, unknown> }[] = [];
function fake(n8n: number | "down", resend = 200) {
  calls.length = 0;
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    calls.push({ url, body: JSON.parse(String(init.body)) });
    if (url.includes("/webhook/lead")) {
      if (n8n === "down") throw new Error("down");
      return new Response("{}", { status: n8n });
    }
    return new Response("{}", { status: resend });
  });
}
const env = { ASSETS: { fetch: async () => new Response("") }, RESEND_API_KEY: "fake" };
function post(extra: Record<string, string> = {}, e: Partial<typeof env> = env) {
  const fields = { name: "Test Person", email: "test@example.com", phone: "000", source: "instant quote", business: "Cafe", quote: "5 pages", _t: String(Date.now() - 10000), ...extra };
  return worker.fetch(new Request("https://sonykundesign.com/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(fields).toString(),
  }), e as typeof env);
}
afterEach(() => vi.unstubAllGlobals());

describe("/api/contact", () => {
  it("sends the lead to n8n with brand and every field, and no second email", async () => {
    fake(200);
    expect((await post()).status).toBe(200);
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toContain("brand=Sonykun");
    expect(calls[0].body).toEqual({ name: "Test Person", email: "test@example.com", phone: "000", message: "business: Cafe\nquote: 5 pages", page: "instant quote", lang: "en" });
  });
  it.each([500, 404, "down"] as const)("falls back to email when n8n returns %s", async (n8n) => {
    fake(n8n);
    expect((await post()).status).toBe(200);
    expect(calls.map((c) => c.url)).toEqual([expect.stringContaining("/webhook/lead"), "https://api.resend.com/emails"]);
    expect(String(calls[1].body.html)).toContain("5 pages");
  });
  it("tells the visitor when both paths fail", async () => {
    fake("down", 500);
    expect((await post()).status).toBe(502);
    fake("down");
    expect((await post({}, { ...env, RESEND_API_KEY: "" })).status).toBe(500);
  });
  describe("doubtful submissions: marked email to Sony, never n8n (no auto-reply)", () => {
    const secret = { ...env, TURNSTILE_SECRET_KEY: "s" } as typeof env;
    function turnstile(answer: unknown) {
      calls.length = 0;
      vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
        calls.push({ url, body: JSON.parse(String(init.body)) });
        if (url.includes("siteverify") && answer === "down") throw new Error("down");
        return new Response(JSON.stringify(url.includes("siteverify") ? answer : {}));
      });
    }
    const marked = () => {
      expect(calls.some((c) => c.url.includes("/webhook/lead"))).toBe(false);
      expect(String(calls.at(-1)!.body.subject)).toMatch(/^疑似垃圾/);
    };
    it.each(["ciminatio", "hello world", "n/a", "1.5"])("website %s", async (website_url) => {
      fake(200);
      expect((await post({ website_url })).status).toBe(200);
      marked();
    });
    it("form older than a day, no token, rejected token", async () => {
      fake(200);
      await post({ _t: String(Date.now() - 25 * 3600e3) });
      marked();
      turnstile({ success: true });
      await post({}, secret);
      marked();
      turnstile({ success: false, "error-codes": ["invalid-input-response"] });
      await post({ "cf-turnstile-response": "bad" }, secret);
      marked();
    });
    it.each([{ success: true }, "down", { success: false, "error-codes": ["invalid-input-secret"] }])("lets the lead through: %j", async (answer) => {
      turnstile(answer);
      await post({ "cf-turnstile-response": "tok", website_url: "abc.com" }, secret);
      expect(calls.at(-1)!.url).toContain("/webhook/lead");
      expect(JSON.stringify(calls.at(-1)!.body)).not.toContain("tok\"");
      expect(JSON.stringify(calls.at(-1)!.body)).not.toContain("turnstile");
    });
    it.each(["abc.com", " www.abc.ca/page?x=1", "https://facebook.com/my.page", "HTTP://Abc.co.uk:8080/", "例子.中国", "my-shop.myshopify.com"])("accepts %s", async (website_url) => {
      fake(200);
      await post({ website_url });
      expect(calls[0].url).toContain("/webhook/lead");
    });
  });
  it("drops spam before calling anything", async () => {
    fake(200);
    expect((await post({ website_hp: "x" })).status).toBe(200);
    expect(calls).toHaveLength(0);
  });
});
