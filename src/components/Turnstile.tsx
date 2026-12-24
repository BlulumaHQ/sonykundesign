import { useEffect, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

/**
 * Cloudflare Turnstile, inside a <form>. It only checks form submissions: pages stay open to
 * Google and AI crawlers. The script loads when the form comes near the screen, and the box is
 * shown only if Cloudflare wants a click. The token is added to the form as `cf-turnstile-response`.
 * If it can't load (ad blocker, offline) the form still works: worker/index.ts marks the lead instead.
 */
const SITE_KEY = "0x4AAAAAAHACeBwpWoihyRvQ";
const TEST_KEY = "1x00000000000000000000AA"; // Cloudflare's public always-pass key, for local dev
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

interface TurnstileApi {
  render: (el: HTMLElement, options: Record<string, unknown>) => string | undefined;
  reset: (id: string) => void;
  remove: (id: string) => void;
}
const api = () => (window as unknown as { turnstile?: TurnstileApi }).turnstile;

let loading: Promise<void> | null = null;
function load(): Promise<void> {
  loading ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SRC;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      loading = null;
      s.remove();
      reject(new Error("turnstile"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

/** `error`: the form's error message. A token works once, so a failed send needs a new one. */
const Turnstile = ({ error }: { error?: string | null }) => {
  const box = useRef<HTMLDivElement>(null);
  const id = useRef<string>();
  const { lang } = useLanguage();

  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    let gone = false;
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        seen.disconnect();
        load()
          .then(() => {
            if (gone) return;
            id.current = api()?.render(el, {
              sitekey: ["localhost", "127.0.0.1"].includes(location.hostname) ? TEST_KEY : SITE_KEY,
              appearance: "interaction-only",
              language: lang === "zh" ? "zh-tw" : "en",
              theme: "light",
              size: "flexible",
              "error-callback": () => true,
            });
          })
          .catch(() => undefined);
      },
      { rootMargin: "400px" },
    );
    seen.observe(el.parentElement ?? el);
    return () => {
      gone = true;
      seen.disconnect();
      if (id.current) api()?.remove(id.current);
      id.current = undefined;
    };
  }, [lang]);

  useEffect(() => {
    if (error && id.current) api()?.reset(id.current);
  }, [error]);

  return <div ref={box} className="empty:hidden" />;
};

export default Turnstile;
