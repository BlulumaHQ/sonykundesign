import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqAccordion from "@/components/FaqAccordion";
import GoogleRating from "@/components/GoogleRating";
import { CompareSection, PrintSection } from "@/components/HomeCompareAndPrint";
import { useLanguage } from "@/i18n/LanguageContext";
import { homeContent, pageMeta, pageMetaZh, localBusinessJsonLd } from "@/i18n/pageContent";
import { usePageMeta } from "@/hooks/usePageMeta";
import { usePortfolioFeed, type FeedItem } from "@/lib/portfolioFeed";
import { selectHomepageProjects } from "@/lib/homepagePortfolio";
import "@/styles/motion-paper.css";

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Words of the manifesto, each wrapped so ink can fill them one by one while scrolling. */
const Ink = ({ text }: { text: string }) => (
  <>
    {text.split(/(\s+)/).map((w, i) => (/^\s+$/.test(w) ? w : <span key={i} className="pp-ink">{w}</span>))}
  </>
);

const projectHref = (it: FeedItem) => `/portfolio/${it.slug}`;

const IndexMotion = () => {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  usePageMeta({
    title: (zh ? pageMetaZh : pageMeta).home.title,
    description: (zh ? pageMetaZh : pageMeta).home.description,
    jsonLd: localBusinessJsonLd,
  });
  const c = homeContent;
  const root = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const { items } = usePortfolioFeed();
  const work = useMemo(() => selectHomepageProjects(items, 8), [items]);
  const [hover, setHover] = useState<FeedItem | null>(null);

  // Smooth scroll for this page only.
  useEffect(() => {
    if (reduceMotion()) return;
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);

  // Floating project preview that trails the pointer over the work index.
  useEffect(() => {
    const el = preview.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
    const move = (e: PointerEvent) => { xTo(e.clientX); yTo(e.clientY); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || reduceMotion()) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Intro.
      gsap.from(".pp-hero .pp-rise", { yPercent: 105, duration: 1.3, ease: "expo.out", stagger: 0.1, delay: 0.1 });
      gsap.from(".pp-hero-meta > *", { opacity: 0, y: 16, duration: 1, ease: "power3.out", stagger: 0.08, delay: 0.5 });
      gsap.from(".pp-window", { scale: 0, duration: 1.4, ease: "expo.out", delay: 0.25 });

      mm.add("(min-width: 900px)", () => {
        // Hero: the photo window opens to full bleed while the two lines part.
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".pp-hero", start: "top top", end: "+=140%", scrub: 0.7, pin: true, invalidateOnRefresh: true } });
        tl.fromTo(".pp-window", { clipPath: "inset(0% 0% 0% 0% round 200px)" }, { width: "100vw", height: "100vh", clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", immediateRender: false }, 0)
          .to(".pp-l1", { xPercent: -30, opacity: 0, ease: "none" }, 0)
          .to(".pp-l2", { xPercent: 30, opacity: 0, ease: "none" }, 0)
          .to(".pp-h1", { y: () => { const m = el.querySelector<HTMLElement>(".pp-hero-meta"); return m ? (m.offsetHeight + 44) / 2 : 0; }, ease: "none" }, 0)
          .to(".pp-hero-meta", { opacity: 0, y: 60, ease: "none", duration: 0.3 }, 0)
          .to(".pp-window img", { scale: 1, ease: "none" }, 0)
          .to(".pp-window-caption", { opacity: 1, y: 0, ease: "none", duration: 0.35 }, 0.65);

        // Services: cards pin in a stack; each one shrinks back as the next arrives.
        const cards = gsap.utils.toArray<HTMLElement>(".pp-svc");
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return;
          gsap.to(card, {
            scale: 0.92 + i * 0.02, filter: "brightness(0.94)", ease: "none",
            scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 20%", scrub: true },
          });
        });
      });

      // Manifesto: words fill with ink one by one.
      gsap.to(".pp-ink", {
        opacity: 1, stagger: 0.1, ease: "none",
        scrollTrigger: { trigger: ".pp-manifesto", start: "top 75%", end: "bottom 45%", scrub: true },
      });

      // Section headings slide up.
      gsap.utils.toArray<HTMLElement>(".pp-reveal").forEach((h) => {
        gsap.from(h.querySelectorAll(".pp-rise"), { yPercent: 105, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: h, start: "top 85%" } });
      });

      // Work index rows draw their rule then fade in.
      gsap.utils.toArray<HTMLElement>(".pp-row").forEach((row) => {
        gsap.from(row, { "--rule": 0, opacity: 0, y: 24, duration: 1, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 92%" } });
      });

      // Process: a line draws through the three steps.
      gsap.fromTo(".pp-steps-line", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".pp-steps", start: "top 70%", end: "bottom 60%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".pp-step").forEach((s, i) => {
        gsap.from(s, { opacity: 0, y: 40, duration: 1, delay: i * 0.12, ease: "power3.out", scrollTrigger: { trigger: ".pp-steps", start: "top 70%" } });
      });

      // Final: badge spins with scroll.
      gsap.to(".pp-badge-ring", { rotate: 360, ease: "none", scrollTrigger: { trigger: ".pp-final", start: "top bottom", end: "bottom top", scrub: 1 } });

      return () => mm.revert();
    }, el);
    return () => ctx.revert();
  }, [lang, work.length]);

  const manifesto = zh
    ? "工具人人都有，眼光只有一個。AI 是我的工具，每個網站與品牌都由我親自主導、親自把關。二十年，五百多個網站，所有價格公開，每位客戶都一樣。"
    : "Everyone has the same tools. Taste is the difference. AI is one of mine — every website and brand is directed and signed off by me. Twenty years. Five hundred websites. Every price public, the same for every client.";

  return (
    <div ref={root} className={`pp ${zh ? "pp-zh" : ""}`}>
      <Header />
      <main>
        {/* ───── HERO ───── */}
        <section className="pp-hero" aria-labelledby="pp-h1">
          <h1 id="pp-h1" className="pp-h1">
            <span className="pp-mask pp-l1"><span className="pp-rise">{zh ? "每個設計，" : "Every design,"}</span></span>
            <span className="pp-window">
              <img
                src="/images/sony-lin-design-studio-hero.webp"
                alt={zh ? "Sony Lin 在溫哥華設計工作室審閱品牌設計稿" : "Sony Lin reviewing brand work in his Vancouver design studio"}
                width={1536} height={1024} fetchPriority="high"
              />
              <span className="pp-window-caption" aria-hidden>
                <span>Sony Lin</span>
                <span>{zh ? "溫哥華 · 自 2005 年" : "Vancouver · Since 2005"}</span>
              </span>
            </span>
            <span className="pp-mask pp-l2"><span className="pp-rise"><em>{zh ? "由我親自定稿。" : "signed off by me."}</em></span></span>
          </h1>
          <div className="pp-hero-meta">
            <p>{c.hero.eyebrow[lang]}</p>
            <div className="pp-ctas">
              <Link to="/contact" className="pp-btn">{c.hero.ctaPrimary[lang]} <ArrowUpRight className="w-4 h-4" /></Link>
              <Link to="/quote" className="pp-btn pp-btn-line">{c.hero.ctaSecondary[lang]} <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <GoogleRating />
          </div>
        </section>

        {/* ───── MANIFESTO ───── */}
        <section className="pp-manifesto">
          <div className="pp-wrap">
            <span className="pp-eyebrow">{zh ? "關於我" : "About me"}</span>
            <p className="pp-manifesto-text"><Ink text={manifesto} /></p>
            <p className="pp-trust">{c.hero.trust[lang]}</p>
          </div>
        </section>

        {/* ───── SERVICES: sticky stacking cards ───── */}
        <section className="pp-services">
          <div className="pp-wrap">
            <div className="pp-head pp-reveal">
              <span className="pp-eyebrow">{c.services.eyebrow[lang]}</span>
              <h2 className="pp-h2"><span className="pp-mask"><span className="pp-rise">{c.services.title[lang]}</span></span></h2>
            </div>
            <div className="pp-svc-list">
              {c.services.cards.map((raw, i) => {
                const card = raw as typeof raw & { badge?: { en: string; zh: string } };
                return (
                  <Link key={i} to={card.href} className={`pp-svc pp-svc-${i + 1}`} style={{ top: `${110 + i * 22}px` }}>
                    <span className="pp-svc-num">0{i + 1}</span>
                    <div className="pp-svc-body">
                      {card.badge && <span className="pp-svc-badge">{card.badge[lang]}</span>}
                      <h3>{card.title[lang]}</h3>
                      <p>{card.body[lang]}</p>
                    </div>
                    <div className="pp-svc-side">
                      <span className="pp-svc-price">{card.price[lang]}</span>
                      <span className="pp-svc-link">{card.link[lang]}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ───── WORK INDEX with trailing preview ───── */}
        <section className="pp-work">
          <div className="pp-wrap">
            <div className="pp-head pp-head-row pp-reveal">
              <div>
                <span className="pp-eyebrow">{c.portfolio.eyebrow[lang]}</span>
                <h2 className="pp-h2"><span className="pp-mask"><span className="pp-rise">{c.portfolio.title[lang]}</span></span></h2>
              </div>
              <Link to="/portfolio" className="pp-btn pp-btn-line">{c.portfolio.cta[lang]} <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <ol className="pp-index" onPointerLeave={() => setHover(null)}>
              {work.map((it, i) => (
                <li key={it.id} className="pp-row" onPointerEnter={() => setHover(it)}>
                  <Link to={projectHref(it)}>
                    <span className="pp-row-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="pp-row-title">{it.title}</span>
                    <span className="pp-row-cat">{(zh ? it.categories_zh?.[0] : it.categories?.[0]) ?? it.category ?? ""}</span>
                    <span className="pp-row-year">{it.project_year ?? ""}</span>
                    {it.featured_image_url && <img className="pp-row-thumb" src={it.featured_image_url} alt="" loading="lazy" />}
                    <ArrowUpRight className="pp-row-arrow" />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          <div ref={preview} className={`pp-preview ${hover ? "is-on" : ""}`} aria-hidden>
            {work.map((it) => (
              <img key={it.id} src={it.featured_image_url ?? ""} alt="" className={hover?.id === it.id ? "is-active" : ""} loading="lazy" />
            ))}
          </div>
        </section>

        {/* ───── PROCESS ───── */}
        <section className="pp-process">
          <div className="pp-wrap">
            <div className="pp-head pp-reveal">
              <span className="pp-eyebrow">{c.process.eyebrow[lang]}</span>
              <h2 className="pp-h2"><span className="pp-mask"><span className="pp-rise">{c.process.title[lang]}</span></span></h2>
              <p className="pp-lead">{c.process.subtext[lang]}</p>
            </div>
            <div className="pp-steps">
              <span className="pp-steps-line" aria-hidden />
              {c.process.steps.map((s, i) => (
                <div key={i} className="pp-step">
                  <span className="pp-step-dot" aria-hidden />
                  <span className="pp-step-num">0{i + 1}</span>
                  <h3>{s.title[lang]}</h3>
                  <p>{s.body[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CompareSection />

        {/* ───── BUNDLE ───── */}
        <section className="pp-bundle">
          <div className="pp-wrap pp-bundle-grid">
            <div className="pp-reveal">
              <span className="pp-eyebrow">{c.bundle.eyebrow[lang]}</span>
              <h2 className="pp-h2"><span className="pp-mask"><span className="pp-rise">{c.bundle.title[lang]}</span></span></h2>
            </div>
            <div>
              <p className="pp-lead">{c.bundle.body[lang]}</p>
              <ul>{c.bundle.checklist[lang].map((x, i) => <li key={i}><span>{String(i + 1).padStart(2, "0")}</span>{x}</li>)}</ul>
              <Link to="/pricing" className="pp-btn pp-btn-invert">{c.bundle.cta[lang]} <ArrowUpRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </section>

        <PrintSection />
        <TestimonialsSection />

        {/* ───── FAQ ───── */}
        <section className="pp-faq">
          <div className="pp-wrap pp-faq-grid">
            <div className="pp-faq-head">
              <span className="pp-eyebrow">{c.faq.eyebrow[lang]}</span>
              <h2 className="pp-h2">{c.faq.title[lang]}</h2>
            </div>
            <FaqAccordion items={c.faq.items.map((it) => ({ q: it.q[lang], a: it.a[lang] }))} />
          </div>
        </section>

        {/* ───── FINAL ───── */}
        <section className="pp-final">
          <div className="pp-marquee" aria-hidden>
            <div>{Array.from({ length: 4 }, (_, i) => <span key={i}>{c.finalCta.title[lang]} <em>✳</em> </span>)}</div>
          </div>
          <div className="pp-wrap pp-final-grid">
            <div>
              <h2 className="pp-h2">{c.finalCta.title[lang]}</h2>
              <p className="pp-lead">{c.finalCta.body[lang]}</p>
              <a href="tel:6042621168" className="pp-tel">{zh ? "或致電 (604) 262-1168" : "Or call (604) 262-1168"}</a>
            </div>
            <Link to="/contact" className="pp-badge" aria-label={c.finalCta.cta[lang]}>
              <svg className="pp-badge-ring" viewBox="0 0 200 200" aria-hidden>
                <defs><path id="pp-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
                <text><textPath href="#pp-circle">{zh ? "取得免費預覽 · 取得免費預覽 · 取得免費預覽 · " : "FREE PREVIEW · FREE PREVIEW · FREE PREVIEW · "}</textPath></text>
              </svg>
              <ArrowUpRight className="pp-badge-arrow" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default IndexMotion;
