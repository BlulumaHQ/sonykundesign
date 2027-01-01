// Build-time SEO: after `vite build`, write a static HTML file per indexable route
// (home, services, pricing, contact, case studies, portfolio projects and
// categories from the central CMS) with its own title, description, canonical and
// structured data, plus a complete sitemap.xml. The SPA still boots on top.
// Page text (Dec 18 2026): the real React pages are rendered through Vite SSR
// (src/prerender.tsx) and reduced to plain headings/paragraphs/links (cleanHtml.ts),
// so crawlers that don't run JavaScript read the same words visitors see.
import fs from "node:fs";
import path from "node:path";
import { createServer, type Plugin, type ResolvedConfig } from "vite";
import { cleanHtml } from "./cleanHtml";
import { pagePreloads, readManifest, styledHtml } from "./styledHtml";
import { GUIDE_LIVE, NOINDEX, ROUTE_META, SITE } from "../src/lib/seoRoutes";
import { pageMeta, pageMetaZh, homeContent, servicesContent, pricingContent, localBusinessJsonLd } from "../src/i18n/pageContent";
import { HREFLANG, localizePath, type UrlLang as Lang, type UrlLocale } from "../src/lib/locale";
import * as OpenCC from "opencc-js/t2cn";
import { richmondContent, richmondMeta } from "../src/data/richmondPage";
import { insights } from "../src/data/insights";
import { GUIDE_BASE, guideHub, guideIndustries, plainHeading } from "../src/data/websiteGuide";

const CMS_URL = "https://uzdjwpkgldzhnoxjeyrw.supabase.co";
const CMS_KEY = "sb_publishable_ifsg2zxajGqu19GsJ2X4RQ_KHBHGIvi"; // public, read-only (RLS)
const DEFAULT_IMAGE = `${SITE}/og/sonykun-og.jpg`;

interface Page {
  path: string; // language-neutral
  lang: Lang;
  enOnly?: boolean; // English-only content: canonical to EN, no zh alternate
  zhOnly?: boolean; // Chinese-only content: no EN alternate, x-default = zh
  noindex?: boolean; // written to dist with a noindex tag, left out of the sitemap
  title: string;
  description: string;
  image?: string;
  priority: number;
  lastmod?: string;
  jsonLd?: object[];
  body?: string;
  styled?: boolean; // body carries the site's own classes: show it straight away
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (p: string, lang: UrlLocale = "en") => `${SITE}${localizePath(p, lang)}`;
const catSlug = (name: string) =>
  name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const crumbs = (lang: Lang, items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path, lang) })),
});

const setTag = (html: string, re: RegExp, tag: string) =>
  re.test(html) ? html.replace(re, tag) : html.replace("</head>", `  ${tag}\n</head>`);

/** Chinese pages load their own Chinese fonts. English pages load none: the few 中文 labels use system fonts. */
const zhFonts = (family: string) => {
  if (!family) return "";
  const href = `https://fonts.googleapis.com/css2?${family}&display=swap`;
  return `<link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="${href}" media="print" onload="this.media='all'" />
    <noscript><link rel="stylesheet" href="${href}" /></noscript>`;
};

function render(template: string, p: Page) {
  const t = esc(p.title);
  const d = esc(p.description);
  const img = esc(p.image ?? DEFAULT_IMAGE);
  const canonical = abs(p.path, p.enOnly ? "en" : p.lang);
  let html = template.replace(/<html lang="[^"]*">/, `<html lang="${p.lang === "zh" ? "zh-Hant" : "en"}">`);
  html = html.replace("<!-- zh-fonts -->", zhFonts(p.lang === "zh" ? "family=Noto+Sans+TC:wght@400;500;700" : ""));
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${t}</title>`);
  html = setTag(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${d}">`);
  html = setTag(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${t}">`);
  html = setTag(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${d}">`);
  html = setTag(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${t}">`);
  html = setTag(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${d}">`);
  html = setTag(html, /<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${img}">`);
  html = setTag(html, /<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${img}">`);
  html = setTag(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${canonical}">`);
  html = setTag(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}">`);
  if (p.noindex) html = setTag(html, /<meta name="robots"[^>]*>/, `<meta name="robots" content="noindex, follow">`);
  const alternates = [
    ...(p.zhOnly ? [] : [`<link rel="alternate" hreflang="${HREFLANG.en}" href="${abs(p.path, "en")}">`]),
    ...(p.enOnly
      ? []
      : [
          `<link rel="alternate" hreflang="${HREFLANG.zh}" href="${abs(p.path, "zh")}">`,
          `<link rel="alternate" hreflang="${HREFLANG["zh-cn"]}" href="${abs(p.path, "zh-cn")}">`,
        ]),
    `<link rel="alternate" hreflang="x-default" href="${abs(p.path, p.zhOnly ? "zh" : "en")}">`,
    `<meta property="og:locale" content="${p.lang === "zh" ? "zh_TW" : "en_CA"}">`,
  ].join("\n  ");
  html = html.replace("</head>", `  ${alternates}\n</head>`);
  if (p.jsonLd?.length) {
    const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": p.jsonLd }).replace(/</g, "\\u003c");
    html = html.replace("</head>", `  <script type="application/ld+json">${ld}</script>\n</head>`);
  }
  // Invisible until React replaces it (no flash of unstyled text); shown when JavaScript is off.
  if (p.body) {
    const hide = "position:absolute;inset:0;overflow:hidden;opacity:0;pointer-events:none";
    const show = `<noscript><style>[data-prerender]{position:static!important;overflow:visible!important;opacity:1!important;pointer-events:auto!important;max-width:760px;margin:0 auto;padding:24px;line-height:1.6}</style></noscript>`;
    html = html
      .replace("</head>", () => `  ${p.styled ? "" : show}\n</head>`)
      .replace('<div id="root"></div>', () => `<div id="root"><div data-prerender${p.styled ? "" : ` style="${hide}"`}>${p.body}</div></div>`);
  }
  return html;
}

/** 行業網站指南: Chinese only. Plain-text version of the page for crawlers; the SPA boots on top. */
function guidePages(): Page[] {
  const common = { lang: "zh" as Lang, zhOnly: true, noindex: !GUIDE_LIVE };
  const href = (slug: string) => localizePath(`${GUIDE_BASE}/${slug}`, "zh");
  const list = (items: { t: string; d: string }[]) => `<ul>${items.map((i) => `<li><strong>${esc(i.t)}</strong>：${esc(i.d)}</li>`).join("")}</ul>`;
  return [
    {
      ...common,
      path: GUIDE_BASE,
      ...guideHub.meta,
      priority: 0.6,
      body: `<main><h1>${esc(plainHeading(guideHub.h1))}</h1><p>${esc(guideHub.answer)}</p><h2>${esc(guideHub.listTitle)}</h2><ul>${guideIndustries
        .map((g) => `<li><a href="${href(g.slug)}">${esc(g.name)}</a>：${esc(g.teaser)}</li>`)
        .join("")}</ul><h2>${esc(guideHub.basicsTitle)}</h2>${list(guideHub.basics)}</main>`,
      jsonLd: [crumbs("zh", [{ name: "首頁", path: "/" }, { name: "各行業網站指南", path: GUIDE_BASE }])],
    },
    ...guideIndustries.map((g) => ({
      ...common,
      path: `${GUIDE_BASE}/${g.slug}`,
      ...g.meta,
      priority: 0.6,
      body: `<main><h1>${esc(plainHeading(g.h1))}</h1><p>${esc(g.answer)}</p><h2>${esc(g.pagesTitle)}</h2>${list(
        g.pages.map((p) => ({ t: p.name, d: `${p.why}${p.prep}` })),
      )}<h2>${esc(g.wireTitle)}</h2>${list(g.wireNotes)}<h2>${esc(plainHeading(g.special.title))}</h2><p>${esc(g.special.intro)}</p>${list(
        g.special.rows.map(([a, b, c]) => ({ t: a, d: `${b}${c}` })),
      )}<h2>${esc(g.pitfallsTitle)}</h2>${list(g.pitfalls)}</main>`,
      jsonLd: [crumbs("zh", [{ name: "首頁", path: "/" }, { name: "各行業網站指南", path: GUIDE_BASE }, { name: g.name, path: `${GUIDE_BASE}/${g.slug}` }])],
    })),
  ];
}

function staticPages(root: string): Page[] {
  const pages: Page[] = [];
  for (const lang of ["en", "zh"] as Lang[]) {
    const pm = lang === "zh" ? pageMetaZh : pageMeta;
    // FAQPage built from the same Q&A the page shows (FaqAccordion), in the page language.
    const faqLd = (items: readonly { q: Record<Lang, string>; a: Record<Lang, string> }[]) => ({
      "@type": "FAQPage",
      mainEntity: items.map((it) => ({
        "@type": "Question",
        name: it.q[lang],
        acceptedAnswer: { "@type": "Answer", text: it.a[lang] },
      })),
    });
    const { "@context": _ctx, ...business } = localBusinessJsonLd;
    pages.push(
      { path: "/", lang, ...pm.home, priority: 1, jsonLd: [business, faqLd(homeContent.faq.items)] },
      { path: "/services", lang, ...pm.services, priority: 0.8, jsonLd: [faqLd(servicesContent.faq.items)] },
      { path: "/pricing", lang, ...pm.pricing, priority: 0.8, jsonLd: [faqLd(pricingContent.faq.items)] },
      {
        path: "/website-design-richmond-bc",
        lang,
        ...richmondMeta[lang],
        priority: 0.7,
        jsonLd: [
          faqLd(richmondContent.faq),
          crumbs(lang, [{ name: lang === "zh" ? "首頁" : "Home", path: "/" }, { name: richmondContent.h1[lang], path: "/website-design-richmond-bc" }]),
        ],
        body: `<main><h1>${esc(richmondContent.h1[lang])}</h1><p>${esc(richmondContent.answer[lang])}</p></main>`,
      },
    );
    for (const [p, m] of Object.entries(ROUTE_META)) {
      if (NOINDEX.has(p)) continue;
      const post = insights.find((a) => p === `/insights/${a.slug}`);
      if (post) {
        const image = `${SITE}${post.cover.src}`;
        const home = { name: lang === "zh" ? "首頁" : "Home", path: "/" };
        pages.push({
          path: p, lang, ...m[lang], priority: 0.7, image, lastmod: post.date,
          jsonLd: [
            {
              "@type": "BlogPosting", headline: post[lang].title, description: post[lang].description, image,
              datePublished: post.date, dateModified: post.date, inLanguage: HREFLANG[lang], mainEntityOfPage: abs(p, lang),
              author: { "@type": "Person", name: "Sony Lin", url: SITE }, publisher: { "@type": "Organization", name: "Sonykun Design", url: SITE },
            },
            crumbs(lang, [home, { name: lang === "zh" ? "文章" : "Insights", path: "/insights" }, { name: post[lang].title, path: p }]),
          ],
        });
        continue;
      }
      pages.push({ path: p, lang, ...m[lang], priority: p === "/portfolio" ? 0.9 : p === "/contact" ? 0.8 : p === "/insights" ? 0.6 : 0.4 });
    }
  }
  pages.push(...guidePages());
  // Case studies (English-only content): read slug/name/subtitle/overview from the data file.
  const src = fs.readFileSync(path.join(root, "src/data/caseStudies.ts"), "utf8");
  const re = /slug:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*subtitle:\s*"([^"]+)",[\s\S]*?overview:\s*\n?\s*"([^"]+)"/g;
  for (const m of src.matchAll(re)) {
    const [, slug, name, subtitle, raw] = m;
    const overview = raw.replace(/\\n/g, " ").replace(/\s+/g, " ").trim();
    const description = overview.length > 160 ? `${overview.slice(0, 157).trimEnd()}…` : overview;
    const p = `/case-study/${slug}`;
    pages.push({
      path: p,
      lang: "en",
      enOnly: true,
      title: `${name} Case Study | Sonykun Design`,
      description,
      priority: 0.7,
      jsonLd: [crumbs("en", [{ name: "Home", path: "/" }, { name: "Case Studies", path: "/case-study" }, { name, path: p }])],
    });
  }
  return pages;
}

interface FeedRow {
  title: string;
  slug: string;
  excerpt: string | null;
  featured_image_url: string | null;
  homepage_full_url: string | null;
  services: string[] | null;
  categories: string[] | null;
  categories_zh: string[] | null;
  category: string | null;
  publish_date: string | null;
}

async function fetchPortfolio(): Promise<FeedRow[]> {
  const file = process.env.PRERENDER_PORTFOLIO_FILE; // local testing hook
  if (file) return JSON.parse(fs.readFileSync(file, "utf8")) as FeedRow[];
  const cols = "id,live_url,project_year,gallery,title,slug,excerpt,featured_image_url,homepage_full_url,services,categories,categories_zh,category,publish_date";
  const url = `${CMS_URL}/rest/v1/portfolio_feed?select=${cols}&show_on=cs.%7Bsonykun%7D&order=sort_order.asc.nullslast,publish_date.desc.nullslast`;
  const res = await fetch(url, { headers: { apikey: CMS_KEY, Authorization: `Bearer ${CMS_KEY}` }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`portfolio_feed ${res.status}`);
  return (await res.json()) as FeedRow[];
}

const SERVICE_ZH: Record<string, string> = {
  "Website Design": "網站設計",
  "Logo Design": "Logo 設計",
  Branding: "品牌設計",
  "Marketing Materials": "行銷物料",
};

function portfolioPages(rows: FeedRow[]): Page[] {
  const pages: Page[] = [];
  const cats = new Map<string, { name: string; zh: string; items: FeedRow[] }>();
  const names = (r: FeedRow) => (r.categories?.length ? [...new Set(r.categories)] : r.category ? [r.category] : []);
  for (const r of rows) {
    for (const name of names(r)) {
      const slug = catSlug(name);
      const i = r.categories?.indexOf(name) ?? -1;
      const c = cats.get(slug) ?? { name, zh: (i >= 0 && r.categories_zh?.[i]) || name, items: [] };
      c.items.push(r);
      cats.set(slug, c);
    }
  }
  for (const lang of ["en", "zh"] as Lang[]) {
    const zh = lang === "zh";
    for (const r of rows) {
      if (!r.slug) continue;
      const cat = zh ? r.categories_zh?.[0] ?? names(r)[0] : names(r)[0];
      const svc = (r.services ?? []).filter(Boolean).map((sv) => (zh ? SERVICE_ZH[sv] ?? sv : sv));
      // Keep in sync with src/pages/ProjectDetail.tsx.
      const title = zh ? `${r.title}｜網站設計作品｜Sonykun Design` : `${r.title} — Website Design | Sonykun Design Portfolio`;
      const description = zh
        ? `Sonykun Design 為 ${r.title} 打造的網站作品${cat ? `（${cat}）` : ""}。服務內容：${svc.join("、") || "網站設計"}。`
        : r.excerpt?.trim() || `${r.title} website designed and built by Sonykun Design${cat ? ` (${cat})` : ""}. Services: ${svc.join(", ") || "Website Design"}.`;
      const p = `/portfolio/${r.slug}`;
      const image = r.featured_image_url ?? r.homepage_full_url ?? undefined;
      pages.push({
        path: p,
        lang,
        title,
        description,
        image,
        priority: 0.5,
        lastmod: r.publish_date?.slice(0, 10),
        body: `<main><h1>${esc(r.title)}</h1><p>${esc(description)}</p></main>`,
        jsonLd: [
          { "@type": "CreativeWork", name: r.title, description, inLanguage: HREFLANG[lang], url: abs(p, lang), ...(image ? { image } : {}), creator: { "@type": "Organization", name: "Sonykun Design", url: SITE } },
          crumbs(lang, [{ name: zh ? "首頁" : "Home", path: "/" }, { name: zh ? "作品集" : "Portfolio", path: "/portfolio" }, { name: r.title, path: p }]),
        ],
      });
    }
    for (const [slug, c] of cats) {
      const p = `/portfolio/${slug}`;
      const name = zh ? c.zh : c.name;
      const links = c.items.map((r) => `<li><a href="${localizePath(`/portfolio/${r.slug}`, lang)}">${esc(r.title)}</a></li>`).join("");
      const title = zh ? `${name}網站設計作品｜Sonykun Design` : `${name} Website Design Portfolio | Sonykun Design`;
      pages.push({
        path: p,
        lang,
        title,
        description: zh
          ? `瀏覽 Sonykun Design 為${name}產業打造的 ${c.items.length} 個網站作品。`
          : `Browse ${c.items.length} ${name} websites designed and built by Sonykun Design in Vancouver.`,
        priority: 0.6,
        body: `<main><h1>${esc(title)}</h1><ul>${links}</ul></main>`,
        jsonLd: [crumbs(lang, [{ name: zh ? "首頁" : "Home", path: "/" }, { name: zh ? "作品集" : "Portfolio", path: "/portfolio" }, { name, path: p }])],
      });
    }
  }
  return pages;
}

/** Fill in `body` for every page that has its own React route, from the real components. */
async function addPageText(pages: Page[], config: ResolvedConfig, rows: FeedRow[], manifest: ReturnType<typeof readManifest>) {
  // The dev server compiles JSX for React's development runtime, which is empty under NODE_ENV=production.
  const env = process.env.NODE_ENV;
  process.env.NODE_ENV = "development";
  const server = await createServer({
    root: config.root,
    configFile: config.configFile || undefined,
    server: { middlewareMode: true, hmr: false, watch: null },
    appType: "custom",
    logLevel: "error",
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const { renderRoute, ready } = (await server.ssrLoadModule("/src/prerender.tsx")) as { renderRoute: (p: string, l: Lang, feed?: FeedRow[]) => string; ready: () => Promise<unknown> };
    await ready();
    for (const p of pages) {
      // Project and category pages load the CMS feed in the browser, so hand it to the render.
      // If that fails they keep the short text built from the feed in portfolioPages.
      const isFeedPage = p.path.startsWith("/portfolio/");
      try {
        // Pages that need the CMS feed keep the plain text version; every other page is shown as it will look.
        if (!p.path.startsWith("/portfolio")) {
          p.body = styledHtml(renderRoute(p.path, p.lang), config.root, manifest);
          p.styled = true;
          continue;
        }
        let text = cleanHtml(renderRoute(p.path, p.lang, isFeedPage ? rows : undefined));
        if (isFeedPage) {
          const slug = p.path.slice("/portfolio/".length);
          if (rows.some((r) => r.slug === slug)) {
            // Keep the page description (Chinese on /zh; the CMS excerpt is English only).
            const d = `<p>${esc(p.description)}</p>`;
            if (!text.includes(d)) text = text.replace("</h1>", () => `</h1>${d}`);
          } else {
            // Category: the page shows 20 per screen; keep a link to every project.
            const rest = [...(p.body ?? "").matchAll(/<li><a href="([^"]+)">[\s\S]*?<\/a><\/li>/g)]
              .filter((m) => !text.includes(`href="${m[1]}"`))
              .map((m) => m[0])
              .join("");
            if (rest) text = text.replace("<footer>", () => `<ul>${rest}</ul><footer>`);
          }
        }
        if (p.path === "/portfolio" && rows.length) {
          // The list loads from the CMS in the browser, so add it here.
          const items = rows.filter((r) => r.slug).map((r) => `<li><a href="${localizePath(`/portfolio/${r.slug}`, p.lang)}">${esc(r.title)}</a></li>`).join("");
          text = text.replace(/<nav>(?:(?!<\/nav>)[\s\S])*<\/nav>(?=<footer>)/, "").replace("<footer>", `<ul>${items}</ul><footer>`);
        }
        const i = text.indexOf("<footer>");
        p.body = i < 0 ? `<main>${text}</main>` : `<main>${text.slice(0, i)}</main>${text.slice(i)}`;
      } catch (e) {
        config.logger.warn(`sonykun-prerender: no text for ${p.lang} ${p.path} (${(e as Error).message})`);
      }
    }
  } finally {
    await server.close();
    process.env.NODE_ENV = env;
  }
}

// Simplified Chinese twin of a Traditional page: same HTML, converted with OpenCC (Taiwan -> Mainland),
// canonical/og:url/lang switched to /zh-cn and in-page /zh links pointed at /zh-cn.
const toCn = OpenCC.Converter({ from: "twp", to: "cn" });
function renderCn(html: string, p: Page) {
  const zhUrl = abs(p.path, "zh");
  const cnUrl = abs(p.path, "zh-cn");
  let out = html
    .replaceAll("family=Noto+Sans+TC", "family=Noto+Sans+SC")
    .replace('<html lang="zh-Hant">', '<html lang="zh-Hans">')
    .replace(`<link rel="canonical" href="${zhUrl}">`, `<link rel="canonical" href="${cnUrl}">`)
    .replace(`<meta property="og:url" content="${zhUrl}">`, `<meta property="og:url" content="${cnUrl}">`)
    .replace('<meta property="og:locale" content="zh_TW">', '<meta property="og:locale" content="zh_CN">');
  const i = out.indexOf('<div id="root">');
  if (i >= 0) out = out.slice(0, i) + out.slice(i).replace(/href="\/zh(?=[/"])/g, 'href="/zh-cn');
  return toCn(out);
}

function sitemap(pages: Page[]) {
  const all: (Page & { loc: UrlLocale })[] = pages.filter((p) => !p.noindex).flatMap((p) =>
    p.lang === "zh" && !p.enOnly ? [{ ...p, loc: "zh" as UrlLocale }, { ...p, loc: "zh-cn" as UrlLocale }] : [{ ...p, loc: p.lang as UrlLocale }],
  );
  const urls = all.map((p) =>
    [
      "  <url>",
      `    <loc>${abs(p.path, p.loc)}</loc>`,
      p.zhOnly ? "" : `    <xhtml:link rel="alternate" hreflang="${HREFLANG.en}" href="${abs(p.path, "en")}"/>`,
      p.enOnly ? "" : `    <xhtml:link rel="alternate" hreflang="${HREFLANG.zh}" href="${abs(p.path, "zh")}"/>`,
      p.enOnly ? "" : `    <xhtml:link rel="alternate" hreflang="${HREFLANG["zh-cn"]}" href="${abs(p.path, "zh-cn")}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(p.path, p.zhOnly ? "zh" : "en")}"/>`,
      p.lastmod ? `    <lastmod>${p.lastmod}</lastmod>` : "",
      `    <priority>${p.priority.toFixed(1)}</priority>`,
      p.image && /^https?:/.test(p.image) ? `    <image:image><image:loc>${esc(p.image)}</image:loc></image:image>` : "",
      "  </url>",
    ]
      .filter(Boolean)
      .join("\n"),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`;
}

export default function prerenderPlugin(): Plugin {
  let config: ResolvedConfig;
  return {
    name: "sonykun-prerender",
    apply: "build",
    configResolved(c) {
      config = c;
    },
    async closeBundle() {
      const outDir = path.resolve(config.root, config.build.outDir);
      const indexFile = path.join(outDir, "index.html");
      if (!fs.existsSync(indexFile)) return;
      const template = fs.readFileSync(indexFile, "utf8");
      const pages = staticPages(config.root);
      const manifest = readManifest(outDir);
      let rows: FeedRow[] = [];
      try {
        rows = await fetchPortfolio();
        pages.push(...portfolioPages(rows));
        config.logger.info(`sonykun-prerender: ${rows.length} portfolio projects from CMS`);
      } catch (e) {
        config.logger.warn(`sonykun-prerender: portfolio skipped (${(e as Error).message})`);
      }
      try {
        await addPageText(pages, config, rows, manifest);
      } catch (e) {
        config.logger.warn(`sonykun-prerender: page text skipped (${(e as Error).message})`);
      }
      // First paint: start the headline font, and on the homepage the first two work pictures, with the HTML itself.
      const font = fs.readdirSync(path.join(outDir, "assets")).find((f) => /^special-gothic-latin-standard-normal.*\.woff2$/.test(f));
      const shot = (n: string) => `<link rel="preload" as="image" imagesrcset="/images/work/${n}-sm.webp 560w, /images/work/${n}.webp 960w" imagesizes="(max-width: 767px) 50vw, 25vw" fetchpriority="high">`;
      const preloads = pagePreloads(path.join(config.root, "src/components/AnimatedRoutes.tsx"), manifest);
      const heads = (route: string) => [
        preloads(route),
        font ? `<link rel="preload" as="font" type="font/woff2" href="/assets/${font}" crossorigin>` : "",
        ...(route === "/" ? [shot("kaolin-branding-1"), shot("gbao-branding-3")] : []),
      ].join("");
      for (const p of pages) {
        // /contact -> contact.html: served at /contact on Netlify and Cloudflare Pages without a trailing-slash redirect.
        const rel = localizePath(p.path, p.lang);
        const file = rel === "/" ? indexFile : path.join(outDir, `${rel.slice(1)}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        const html = render(template, p).replace("</head>", () => `${heads(p.path)}</head>`);
        fs.writeFileSync(file, html);
        if (p.lang === "zh" && !p.enOnly) {
          const cnRel = localizePath(p.path, "zh-cn");
          const cnFile = path.join(outDir, `${cnRel.slice(1)}.html`);
          fs.mkdirSync(path.dirname(cnFile), { recursive: true });
          fs.writeFileSync(cnFile, renderCn(html, p));
        }
      }
      fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap(pages));
      config.logger.info(`sonykun-prerender: wrote ${pages.length} pages + sitemap.xml`);
    },
  };
}
