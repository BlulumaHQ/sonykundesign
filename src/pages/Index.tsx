import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import HomeFeaturedWork from "@/components/HomeFeaturedWork";
import GoogleRating from "@/components/GoogleRating";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqAccordion from "@/components/FaqAccordion";
import ImageMarquee from "@/components/ImageMarquee";
import SplitTextReveal from "@/components/SplitTextReveal";
import LinePattern from "@/components/LinePattern";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { homeContent, pageMeta, pageMetaZh } from "@/i18n/pageContent";
import { usePageMeta } from "@/hooks/usePageMeta";
import FeaturedRotator from "@/components/FeaturedRotator";
import { CompareSection, PrintSection } from "@/components/HomeCompareAndPrint";
import HeroSlider from "@/components/HeroSlider";
import WhyDifferent from "@/components/WhyDifferent";

gsap.registerPlugin(ScrollTrigger);


const Index = () => {
  const { lang } = useLanguage();
  const isZh = lang === "zh";
  usePageMeta({
    title: (isZh ? pageMetaZh : pageMeta).home.title,
    description: (isZh ? pageMetaZh : pageMeta).home.description,
    // LocalBusiness + FAQPage JSON-LD are written into the prerendered HTML (scripts/prerenderPlugin.ts).
  });

  const c = homeContent;
  const root = useRef<HTMLDivElement>(null);

  // Links such as /#free-website-check: go to that section once the page has laid out.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ block: "start" });
    const timers = [400, 1200].map((ms) => window.setTimeout(go, ms));
    return () => timers.forEach(clearTimeout);
  }, []);


  // GSAP scroll choreography: pinned philosophy,
  // and horizontal capabilities ribbon.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      // Pinned philosophy chapter — lines reveal + progress bar + counter
      const phil = document.querySelector<HTMLElement>(".js-philosophy");
      if (phil) {
        const lines = phil.querySelectorAll<HTMLElement>(".js-philosophy-line");
        const cards = phil.querySelectorAll<HTMLElement>(".js-phil-card");
        const progress = phil.querySelector<HTMLElement>(".js-phil-progress");
        const counter = phil.querySelector<HTMLElement>(".js-phil-counter");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: phil,
            start: "top top",
            end: "+=160%",
            pin: true,
            scrub: 0.5,
            onUpdate: (self) => {
              if (progress) progress.style.width = `${self.progress * 100}%`;
              if (counter) {
                const step = Math.min(3, Math.floor(self.progress * 3) + 1);
                counter.textContent = `0${step} / 03`;
              }
            },
          },
        });
        tl.fromTo(lines, { opacity: 0.12, y: 30 }, { opacity: 1, y: 0, stagger: 0.6, ease: "power2.out" })
          .fromTo(cards, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.15, ease: "power2.out" }, "-=0.4");
      }

      // Statement: words darken one by one while scrolling.
      gsap.to(".js-ink", {
        opacity: 1, stagger: 0.1, ease: "none",
        scrollTrigger: { trigger: ".js-statement", start: "top 75%", end: "bottom 50%", scrub: true },
      });

      // Services: sticky cards stack; each one eases back as the next covers it (desktop only).
      if (window.innerWidth >= 1024) {
        const cards = gsap.utils.toArray<HTMLElement>(".js-stack-card");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card, {
            scale: 0.94, opacity: 0.7, ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 30%", scrub: true },
          });
        });
      }
    }, root);

    return () => ctx.revert();
  }, [lang]);

  const heroLine1 = isZh ? "每個設計，" : "I design";
  const heroLine2 = isZh ? "由我親自" : "websites & brands";
  const heroLine3 = isZh ? "定稿。" : "for small business.";

  return (
    <div ref={root}>
      <Header />
      <main>
        {/* ─────────── HERO SLIDER: Sony + the work ─────────── */}
        <HeroSlider />

        {/* ─────────── MARQUEE STRIP (kept) ─────────── */}
        <ImageMarquee />

        {/* ─────────── STATEMENT: words darken while scrolling ─────────── */}
        <section className="js-statement py-24 md:py-36">
          <div className="container-wide">
            <span className="eyebrow">{isZh ? "關於我" : "About me"}</span>
            <p className="font-display font-medium text-[30px] sm:text-[44px] md:text-[60px] lg:text-[72px] leading-[1.12] tracking-[-0.02em] max-w-6xl">
              {(isZh
                ? "二十年，五百多個網站。回你訊息的，就是設計師本人。沒有業務、沒有中間人，所有價格公開，每位客戶都一樣。"
                : "Twenty years. Five hundred websites. The person who answers your message is the designer — no account managers, no middlemen. Every price public, the same for every client."
              )
                .split(isZh ? /(?<=[，。])/ : /(\s+)/)
                .map((w, i) => (/^\s+$/.test(w) ? w : <span key={i} className="js-ink opacity-[0.15] motion-reduce:opacity-100">{w}</span>))}
            </p>
          </div>
        </section>

        {/* ─────────── KEY FACTS (answer-first, same markup as the Richmond page) ─────────── */}
        <section className="py-24 md:py-32 border-t border-border">
          <div className="container-wide grid grid-cols-12 gap-8 md:gap-16">
            <div className="col-span-12 md:col-span-4">
              <span className="eyebrow">{c.facts.eyebrow[lang]}</span>
              <h2 className="heading-section">{c.facts.title[lang]}</h2>
            </div>
            <div className="col-span-12 md:col-span-8">
              <ul className="divide-y divide-border border-y border-border">
                {c.facts.items[lang].map((f, i) => (
                  <li key={i} className="py-4 flex items-baseline gap-5 text-foreground">
                    <span className="text-[11px] tabular-nums text-muted-foreground w-6">{String(i + 1).padStart(2, "0")}</span>
                    <span className="leading-[1.6]">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ─────────── FEATURED PROJECTS (rotating, hover scrolls the full page) ─────────── */}

          <section className="py-20 md:py-32 border-t border-border">
            <div className="container-wide">
              <FeaturedRotator />
            </div>
          </section>


        {/* ─────────── PINNED PHILOSOPHY (richer scroll choreography) ─────────── */}
        <section className="js-philosophy bg-foreground text-background min-h-screen flex items-center relative overflow-hidden">
          <LinePattern variant="dark" />
          {/* Faint scroll progress bar — animated by GSAP */}
          <div className="absolute top-0 left-0 right-0 h-px bg-white/10 z-10">
            <div className="js-phil-progress h-full bg-[#5B7189] w-0" />
          </div>

          <div className="container-wide py-24 relative z-10">
            <div className="flex items-end justify-between mb-10">
              <span className="eyebrow !text-background/65 !mb-0">
                {c.process.eyebrow[lang]}
              </span>
              <span className="js-phil-counter text-[11px] uppercase tracking-[0.22em] text-background/65 tabular-nums">
                01 / 03
              </span>
            </div>

            <p className="font-display text-[36px] sm:text-[56px] md:text-[80px] lg:text-[112px] leading-[1.05] tracking-[-0.025em]">
              {c.process.steps.map((step, i) => (
                <span key={i} className="js-philosophy-line block relative">
                  <span className="inline-block align-baseline text-[#5B7189]/70 text-[0.35em] tracking-[0.22em] mr-4 md:mr-6 tabular-nums">
                    0{i + 1}
                  </span>
                  {step.title[lang]}.
                </span>
              ))}
            </p>

            <div className="mt-16 grid md:grid-cols-3 gap-10 text-background/65">
              {c.process.steps.map((step, i) => (
                <div key={i} className="js-phil-card border-t border-white/15 pt-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-background/65">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#4F647A]">
                      {isZh ? "步驟" : "Step"}
                    </span>
                  </div>
                  <h3 className="font-display text-lg md:text-xl text-white mb-3 tracking-tight">
                    {step.title[lang]}
                  </h3>
                  <p className="text-sm leading-[1.7]">
                    {step.body[lang]}
                  </p>
                </div>
              ))}
            </div>

            {/* Mouse scroll cue */}
            <div className="mt-16 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-background/65">
              <span className="scroll-cue-mouse text-white/70" aria-hidden />
              <span>{isZh ? "繼續向下捲動" : "Keep scrolling"}</span>
            </div>
          </div>
        </section>

        {/* ─────────── SERVICES: sticky stacking cards ─────────── */}
        <section className="py-24 md:py-32">
          <div className="container-wide">
            <span className="eyebrow">{c.services.eyebrow[lang]}</span>
            <h2 className="heading-section max-w-3xl mb-12 md:mb-16">{c.services.title[lang]}</h2>
            <div className="grid gap-6">
              {c.services.cards.map((rawCard, i) => {
                const card = rawCard as typeof rawCard & { badge?: { en: string; zh: string } };
                const dark = i % 2 === 1;
                return (
                  <Link
                    key={i}
                    to={card.href}
                    style={{ top: `${110 + i * 24}px` }}
                    className={`js-stack-card group lg:sticky origin-top grid grid-cols-12 gap-6 md:gap-10 p-8 md:p-12 min-h-[300px] border ${
                      dark ? "bg-foreground text-background border-foreground" : "bg-background border-border"
                    }`}
                  >
                    <span className={`col-span-12 md:col-span-2 font-display text-5xl md:text-6xl tracking-tight tabular-nums ${dark ? "text-background/65" : "text-[#4F647A]"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="col-span-12 md:col-span-6">
                      {card.badge && (
                        <span className="inline-block mb-4 px-3 py-1 text-[11px] uppercase tracking-[0.18em] bg-[#5B7189] text-white">{card.badge[lang]}</span>
                      )}
                      <h3 className="font-display text-3xl md:text-5xl leading-[1.05] tracking-tight mb-5">{card.title[lang]}</h3>
                      <p className={`text-sm md:text-base leading-[1.7] max-w-lg ${dark ? "text-background/70" : "text-muted-foreground"}`}>{card.body[lang]}</p>
                    </div>
                    <div className={`col-span-12 md:col-span-4 flex flex-col justify-between gap-6 md:border-l md:pl-8 ${dark ? "border-background/20" : "border-border"}`}>
                      <span className="font-display text-xl md:text-2xl leading-snug">{card.price[lang]}</span>
                      <span className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.22em]">
                        {card.link[lang]}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─────────── PORTFOLIO PREVIEW SYSTEM (protected) ─────────── */}
        <section className="relative py-20 md:py-32 border-t border-border">
          <div className="container-wide mb-12 md:mb-16 flex items-end justify-between flex-wrap gap-6">
            <div>
              <span className="eyebrow">{c.portfolio.eyebrow[lang]}</span>
              <h2 className="heading-section max-w-2xl">
                {c.portfolio.title[lang]}
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.22em] border-b border-foreground pb-1 hover:opacity-70"
            >
              {c.portfolio.cta[lang]} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          {/* CMS portfolio — 12 projects per visit, scrollable screenshot previews */}
          <HomeFeaturedWork />
        </section>

        {/* ─────────── WHY AM I DIFFERENT + FREE WEBSITE CHECK ─────────── */}
        <WhyDifferent />

        {/* ─────────── COMPARISON: me vs agency vs DIY ─────────── */}
        <CompareSection />

        {/* ─────────── BUNDLE (dark editorial) ─────────── */}
        <section className="bg-foreground text-background py-24 md:py-40">
          <div className="container-wide">
            <div className="grid grid-cols-12 gap-8 md:gap-16">
              <div className="col-span-12 md:col-span-5">
                <span className="eyebrow !text-background/65">
                  {c.bundle.eyebrow[lang]}
                </span>
                <h2
                  data-reveal
                  className="font-display text-[36px] sm:text-[48px] md:text-[64px] lg:text-[80px] leading-[1.02] tracking-[-0.025em]"
                >
                  {c.bundle.title[lang]}
                </h2>
              </div>
              <div className="col-span-12 md:col-span-7 md:pt-8">
                <p
                  data-reveal
                  className="text-base md:text-lg text-background/70 leading-[1.7] mb-10 max-w-xl"
                >
                  {c.bundle.body[lang]}
                </p>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-4 mb-12 max-w-xl">
                  {c.bundle.checklist[lang].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-baseline gap-3 text-background/85 text-sm"
                    >
                      <span className="text-background/65 tabular-nums text-[11px]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/pricing"
                  className="group inline-flex items-center gap-4 bg-background text-foreground px-6 py-4 rounded-full text-[12px] uppercase tracking-[0.22em] hover:bg-background/90"
                >
                  {c.bundle.cta[lang]}
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────── DESIGN + PRINT ─────────── */}
        <PrintSection />

        {/* ─────────── TESTIMONIALS (kept) ─────────── */}
        <TestimonialsSection />

        {/* ─────────── FAQ ─────────── */}
        <section className="py-24 md:py-32 border-t border-border">
          <div className="container-wide grid grid-cols-12 gap-8 md:gap-16">
            <div className="col-span-12 md:col-span-4 md:sticky md:top-32 md:self-start">
              <span className="eyebrow">{c.faq.eyebrow[lang]}</span>
              <h2 className="heading-section">{c.faq.title[lang]}</h2>
            </div>
            <div className="col-span-12 md:col-span-8">
              <FaqAccordion
                items={c.faq.items.map((item) => ({
                  q: item.q[lang],
                  a: item.a[lang],
                }))}
              />
            </div>
          </div>
        </section>

        {/* ─────────── FINAL OVERSIZED CTA (high contrast, editorial) ─────────── */}
        <section className="relative bg-muted border-t border-border py-24 md:py-36 overflow-hidden">
          <div className="container-wide">
            <div className="flex items-center justify-between mb-10 md:mb-14">
              <span className="eyebrow !mb-0">
                <span className="inline-block w-8 h-px bg-[#5B7189] align-middle mr-3" />
                {isZh ? "下一步" : "Next step"}
              </span>
              <span className="hidden md:inline text-[11px] uppercase tracking-[0.22em] text-foreground/80">
                {isZh ? "01 — 索取免費預覽" : "01 — Request a free preview"}
              </span>
            </div>

            <h2 className="font-display font-medium text-foreground text-[40px] sm:text-[64px] md:text-[96px] lg:text-[128px] leading-[0.95] tracking-[-0.035em] mb-14">
              {c.finalCta.title[lang]}
            </h2>

            <div className="grid grid-cols-12 gap-8 md:gap-12 items-end pt-10 border-t border-foreground/15">
              <p className="col-span-12 md:col-span-6 text-base md:text-lg text-foreground/75 leading-[1.7] max-w-xl">
                {c.finalCta.body[lang]}
              </p>
              <div className="col-span-12 md:col-span-6 flex flex-col sm:flex-row md:justify-end gap-3">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-between gap-6 bg-cta text-cta-foreground px-7 py-5 text-[12px] uppercase tracking-[0.22em] hover:bg-cta-hover transition-colors"
                >
                  {c.finalCta.cta[lang]}
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <a
                  href="tel:6042621168"
                  className="group inline-flex items-center justify-between gap-6 border border-foreground/30 px-7 py-5 text-[12px] uppercase tracking-[0.22em] hover:border-foreground hover:bg-foreground hover:text-background transition-colors"
                >
                  {isZh ? "或致電 (604) 262-1168" : "Or call (604) 262-1168"}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;
