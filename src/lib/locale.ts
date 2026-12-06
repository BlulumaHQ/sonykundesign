// URL-based language: English at /, Traditional Chinese under /zh, Simplified Chinese under /zh-cn.
// Content is written once in Traditional Chinese; /zh-cn is converted to Simplified (OpenCC)
// at build time (pre-rendered HTML) and at runtime (src/lib/simplified.ts).
// Kept free of "@/..." imports so the build-time pre-render can use it.
export type UrlLang = "en" | "zh";
export type UrlLocale = "en" | "zh" | "zh-cn";
export const ZH_PREFIX = "/zh";
export const CN_PREFIX = "/zh-cn";
export const HREFLANG: Record<UrlLocale, string> = { en: "en", zh: "zh-Hant", "zh-cn": "zh-Hans" };

const under = (p: string, prefix: string) => p === prefix || p.startsWith(`${prefix}/`);

export const localeFromPath = (p: string): UrlLocale =>
  under(p, CN_PREFIX) ? "zh-cn" : under(p, ZH_PREFIX) ? "zh" : "en";

/** Content language: both Chinese scripts share the "zh" content. */
export const langFromPath = (p: string): UrlLang => (localeFromPath(p) === "en" ? "en" : "zh");

export const prefixFor = (l: UrlLocale) => (l === "zh-cn" ? CN_PREFIX : l === "zh" ? ZH_PREFIX : "");

/** Strip the language prefix: "/zh-cn/pricing" -> "/pricing", "/zh" -> "/". */
export const stripLang = (p: string) => {
  const pre = prefixFor(localeFromPath(p));
  return pre ? p.slice(pre.length) || "/" : p;
};

/** Is the current browser page Simplified Chinese? (false at build time) */
export const isSimplifiedPage = () =>
  typeof window !== "undefined" && localeFromPath(window.location.pathname) === "zh-cn";

/**
 * Language-neutral path -> path for the given language/locale.
 * "zh" keeps the visitor's current script, so links on /zh-cn pages stay Simplified.
 */
export const localizePath = (p: string, lang: UrlLocale) => {
  const base = stripLang(p);
  const loc: UrlLocale = lang === "zh" && isSimplifiedPage() ? "zh-cn" : lang;
  const pre = prefixFor(loc);
  return pre ? (base === "/" ? pre : `${pre}${base}`) : base;
};
