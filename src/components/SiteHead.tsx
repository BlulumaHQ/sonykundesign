import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { isChineseOnly, isNoindex, ROUTE_META, SITE } from "@/lib/seoRoutes";
import { HREFLANG, prefixFor, type UrlLocale } from "@/lib/locale";
import { useLanguage } from "@/i18n/LanguageContext";

const PLATFORM_HOST = /(^|\.)(lovable\.app|workers\.dev|pages\.dev|netlify\.app)$/i;
/** Preview/platform hosts stay noindex (set by index.html); never override that. */
const onPlatformHost = () => PLATFORM_HOST.test(window.location.hostname.replace(/\.$/, ""));

const upsert = (selector: string, create: () => HTMLElement, attrs: Record<string, string>) => {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
};
const meta = (attr: "name" | "property", key: string, value: string) =>
  upsert(
    `meta[${attr}="${key}"]`,
    () => {
      const m = document.createElement("meta");
      m.setAttribute(attr, key);
      return m;
    },
    { content: value },
  );
const link = (selector: string, attrs: Record<string, string>) =>
  upsert(selector, () => document.createElement("link"), attrs);

/** English-only content (case studies): the /zh URL points its canonical at English. */
const isEnglishOnly = (p: string) => p.startsWith("/case-study/");

/** Canonical, hreflang, og:url/locale and robots for every route, in both languages. */
export default function SiteHead() {
  const { pathname } = useLocation(); // basename (/zh) already stripped
  const { lang, locale } = useLanguage();
  useEffect(() => {
    const clean = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
    const url = (l: UrlLocale) => `${SITE}${prefixFor(l) ? (clean === "/" ? prefixFor(l) : prefixFor(l) + clean) : clean}`;
    const enOnly = isEnglishOnly(clean);
    const zhOnly = isChineseOnly(clean);
    const self: UrlLocale = enOnly ? "en" : zhOnly && locale === "en" ? "zh" : locale;
    link('link[rel="canonical"]', { rel: "canonical", href: url(self) });
    if (zhOnly) document.head.querySelector('link[rel="alternate"][hreflang="en"]')?.remove();
    else link('link[rel="alternate"][hreflang="en"]', { rel: "alternate", hreflang: HREFLANG.en, href: url("en") });
    for (const l of ["zh", "zh-cn"] as const) {
      if (enOnly) document.head.querySelector(`link[rel="alternate"][hreflang="${HREFLANG[l]}"]`)?.remove();
      else link(`link[rel="alternate"][hreflang="${HREFLANG[l]}"]`, { rel: "alternate", hreflang: HREFLANG[l], href: url(l) });
    }
    link('link[rel="alternate"][hreflang="x-default"]', { rel: "alternate", hreflang: "x-default", href: url(zhOnly ? "zh" : "en") });
    meta("property", "og:url", url(self));
    meta("property", "og:locale", locale === "zh-cn" ? "zh_CN" : lang === "zh" ? "zh_TW" : "en_CA");
    if (!onPlatformHost()) meta("name", "robots", isNoindex(clean) ? "noindex, follow" : "index, follow, max-image-preview:large");
    const m = ROUTE_META[clean]?.[lang];
    if (m) {
      document.title = m.title;
      meta("name", "description", m.description);
      meta("property", "og:title", m.title);
      meta("property", "og:description", m.description);
      meta("name", "twitter:title", m.title);
      meta("name", "twitter:description", m.description);
    }
  }, [pathname, lang, locale]);
  return null;
}
