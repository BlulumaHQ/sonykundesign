import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { Lang } from "./translations";
import { langFromPath, localeFromPath, localizePath, stripLang, prefixFor, type UrlLocale } from "@/lib/locale";

interface LanguageContextType {
  lang: Lang;
  /** en / zh (Traditional) / zh-cn (Simplified) */
  locale: UrlLocale;
  setLang: (lang: Lang) => void;
  setLocale: (locale: UrlLocale) => void;
  toggle: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  locale: "en",
  setLang: () => {},
  setLocale: () => {},
  toggle: () => {},
});

export const useLanguage = () => useContext(LanguageContext);

/** `initialLocale` is only for the build-time pre-render, where there is no URL to read. */
export const LanguageProvider = ({ children, initialLocale = "en" }: { children: ReactNode; initialLocale?: UrlLocale }) => {
  // Language comes from the URL (/zh/... = Chinese); switching navigates to the counterpart URL.
  const [lang] = useState<Lang>(() =>
    typeof window !== "undefined" ? langFromPath(window.location.pathname) : initialLocale === "en" ? "en" : "zh",
  );

  const [locale] = useState<UrlLocale>(() =>
    typeof window !== "undefined" ? localeFromPath(window.location.pathname) : initialLocale,
  );

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale === "zh-cn" ? "zh-Hans" : lang === "zh" ? "zh-Hant" : "en";
    }
  }, [lang, locale]);

  const setLocale = (l: UrlLocale) => {
    if (l === locale) return;
    const { pathname, search, hash } = window.location;
    const base = stripLang(pathname);
    const pre = prefixFor(l);
    window.location.assign((pre ? (base === "/" ? pre : pre + base) : base) + search + hash);
  };

  const setLang = (l: Lang) => {
    if (l === lang) return;
    const { pathname, search, hash } = window.location;
    window.location.assign(localizePath(pathname, l) + search + hash);
  };
  const toggle = () => setLang(lang === "en" ? "zh" : "en");

  return (
    <LanguageContext.Provider value={{ lang, locale, setLang, setLocale, toggle }}>
      {children}
    </LanguageContext.Provider>
  );
};
