import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import GoogleRating from "@/components/GoogleRating";
import { usePortfolioFeed } from "@/lib/portfolioFeed";
import { FEATURED_SLUGS } from "@/components/FeaturedRotator";
import { useLanguage } from "@/i18n/LanguageContext";
import { homeContent } from "@/i18n/pageContent";

const ROTATE_MS = 8000;
const EASE = [0.22, 1, 0.36, 1] as const;
const CURTAIN = [0.77, 0, 0.18, 1] as const;

/* Slide transitions (Dec 2026): copy rises in line by line, the studio photo is
   revealed by a right-to-left wipe with a slow Ken Burns drift, and the dark
   work slide rises in like a curtain. Reduced-motion users get a plain fade. */
const copyStagger = { hidden: {}, show: { transition: { staggerChildren: 0.11, delayChildren: 0.35 } } };
const rise = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.85, ease: EASE } },
};

/**
 * Full-width homepage hero, two slides:
 * 01 — Sony himself (the designer who signs off every project)
 * 02 — The work (real client sites from the CMS)
 */
const HeroSlider = () => {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  const c = homeContent.hero;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const { items } = usePortfolioFeed();
  const calm = useReducedMotion();

  const work = useMemo(() => {
    const bySlug = new Map(items.map((it) => [it.slug, it]));
    return FEATURED_SLUGS.map((s) => bySlug.get(s)).filter((it): it is NonNullable<typeof it> => !!it && !!(it.homepage_full_url || it.featured_image_url)).slice(0, 3);
  }, [items]);

  const count = 2;
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % count), ROTATE_MS);
    return () => clearTimeout(t);
  }, [i, paused]);

  const go = (d: number) => setI((n) => (n + d + count) % count);

  const ctas = (
    <div className="flex flex-col sm:flex-row gap-3">
      <Link
        to="/contact"
        className="group inline-flex items-center justify-between gap-6 bg-foreground text-background px-6 py-4 text-[12px] uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
      >
        {c.ctaPrimary[lang]}
        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
      <Link
        to="/quote"
        className="group inline-flex items-center justify-between gap-6 border border-foreground/25 px-6 py-4 text-[12px] uppercase tracking-[0.22em] hover:border-foreground hover:bg-foreground hover:text-background transition-colors"
      >
        {c.ctaSecondary[lang]}
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );

  return (
    <section
      className="relative pt-[76px] md:pt-[96px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label={zh ? "首頁主視覺" : "Homepage hero"}
    >
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {i === 0 ? (
            /* ───── Slide 01: Sony in the studio, full-bleed ───── */
            <motion.div
              key="sony"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeIn" } }}
              transition={{ duration: 0.5, ease: EASE }}
              className="relative flex flex-col lg:block lg:h-[min(78vh,720px)] lg:min-h-[560px]"
            >
              <motion.div
                initial={calm ? false : { clipPath: "inset(0 0 0 100%)" }}
                animate={{ clipPath: "inset(0 0 0 0%)" }}
                transition={{ duration: 1.1, ease: CURTAIN }}
                className="relative h-[46svh] sm:h-[52vw] max-h-[560px] lg:max-h-none lg:absolute lg:inset-0 lg:h-auto overflow-hidden"
              >
                <motion.img
                  src="/images/sony-lin-design-studio-hero.webp"
                  alt={zh ? "Sony Lin 在溫哥華設計工作室審閱品牌設計稿" : "Sony Lin reviewing brand work in his Vancouver design studio"}
                  width={1536}
                  height={1024}
                  fetchPriority="high"
                  initial={calm ? false : { scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 9, ease: "easeOut" }}
                  className="absolute inset-0 w-full h-full object-cover object-[72%_22%] lg:object-[60%_14%]"
                />
                {/* Soft wash on the empty wall side so the headline reads cleanly */}
                <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#f7f6f3] via-[#f7f6f3]/70 via-35% to-transparent to-60%" />
                <div className="lg:hidden absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent" />
              </motion.div>

              <div className="relative container-wide lg:h-full flex flex-col justify-center py-8 sm:py-12 lg:py-0">
                <motion.div className="max-w-[640px]" variants={copyStagger} initial={calm ? false : "hidden"} animate="show">
                  <h1 className="contents">
                  <motion.span variants={rise} className={zh ? "eyebrow" : "eyebrow font-body"}>{c.eyebrow[lang]}</motion.span>
                  <motion.span variants={rise} className="block font-display font-medium tracking-[-0.03em] leading-[1.04] text-[40px] sm:text-[56px] lg:text-[64px] xl:text-[80px]">
                    {zh ? (
                      <>每個設計，<br />由我親自定稿。</>
                    ) : (
                      <>Every design,<br />signed off by me.</>
                    )}
                  </motion.span>
                  </h1>
                  <motion.p variants={rise} className="mt-6 md:mt-8 text-base md:text-lg text-foreground/75 leading-[1.7] max-w-[30rem]">
                    {zh
                      ? "工具人人都有，眼光只有一個。AI 是我的工具，每個網站與品牌都由我親自主導、親自把關。"
                      : "Everyone has the same tools. Taste is the difference. AI is one of mine — every website and brand is directed and signed off by me."}
                  </motion.p>
                  <motion.div variants={rise} className="mt-8 md:mt-10">{ctas}</motion.div>
                  <motion.div variants={rise} className="mt-8 flex items-center gap-5 text-[11px] uppercase tracking-[0.2em] text-foreground/55">
                    <span>Sony Lin</span>
                    <span className="w-6 h-px bg-foreground/25" />
                    <span>{zh ? "20 年 · 500+ 網站" : "20 years · 500+ websites"}</span>
                  </motion.div>
                  <motion.div variants={rise}><GoogleRating className="mt-4" /></motion.div>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            /* ───── Slide 02: the work ───── */
            <motion.div
              key="work"
              initial={calm ? { opacity: 0 } : { clipPath: "inset(100% 0 0 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
              exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeIn" } }}
              transition={{ duration: 0.9, ease: CURTAIN }}
              className="bg-charcoal text-white flex flex-col min-h-[640px] lg:h-[min(78vh,720px)] lg:min-h-[560px] pb-16 lg:pb-0"
            >
              <div className="container-wide pt-10 md:pt-16 grid grid-cols-12 gap-6 items-end">
                <motion.div className="col-span-12 lg:col-span-7" variants={copyStagger} initial={calm ? false : "hidden"} animate="show">
                  <motion.span variants={rise} className="eyebrow !text-white/50">{zh ? "近期作品" : "Recent work"}</motion.span>
                  <motion.h2 variants={rise} className="font-display font-medium tracking-[-0.03em] leading-[1.02] text-[36px] sm:text-[52px] lg:text-[60px] xl:text-[68px] !text-white">
                    {zh ? (
                      <>500+ 個網站，<br /><span className="text-white/55">每一個都是真的生意。</span></>
                    ) : (
                      <>500+ websites.<br /><span className="text-white/55">Every one a real business.</span></>
                    )}
                  </motion.h2>
                </motion.div>
                <div className="col-span-12 lg:col-span-5 lg:justify-self-end">
                  <Link
                    to="/portfolio"
                    className="group inline-flex items-center gap-5 border border-white/30 px-6 py-4 text-[12px] uppercase tracking-[0.22em] hover:bg-white hover:text-charcoal transition-colors"
                  >
                    {zh ? "看所有作品" : "See all work"}
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] mt-10 lg:mt-12 container-wide">
                <div className="absolute inset-x-6 sm:inset-x-8 md:inset-x-12 lg:inset-x-16 top-0 bottom-0 grid grid-cols-3 gap-4 md:gap-6">
                  {(work.length ? work : [null, null, null]).map((it, k) => (
                    <motion.div
                      key={it?.id ?? k}
                      initial={{ y: 60, opacity: 0 }}
                      animate={{ y: k === 1 ? -24 : 0, opacity: 1 }}
                      transition={{ delay: 0.55 + k * 0.12, duration: 0.9, ease: EASE }}
                      className={`relative overflow-hidden bg-white/5 ${k === 1 ? "" : "mt-10"} ${k === 2 ? "hidden sm:block" : ""} ${k === 0 ? "col-span-2 sm:col-span-1" : ""}`}
                    >
                      {it && (
                        <Link to={`/portfolio/${it.slug}`} className="group block h-full">
                          <img
                            src={it.homepage_full_url || it.featured_image_url || ""}
                            alt={`${it.title} website`}
                            loading="lazy"
                            className="w-full h-full object-cover object-top transition-transform duration-[1.6s] ease-out group-hover:scale-[1.03]"
                          />
                          <span className="absolute left-0 bottom-0 bg-charcoal/85 px-3 py-2 text-[11px] uppercase tracking-[0.18em]">{it.title}</span>
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className={`z-10 flex items-center gap-4 px-6 sm:px-8 py-5 lg:p-0 lg:absolute lg:right-16 lg:bottom-6 ${i === 1 ? "bg-charcoal lg:bg-transparent" : ""}`}>
        <span className={`text-[11px] tabular-nums tracking-[0.2em] ${i === 1 ? "text-white/70" : "text-foreground/60"}`}>
          0{i + 1} / 0{count}
        </span>
        {[0, 1].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setI(n)}
            aria-label={zh ? `第 ${n + 1} 張` : `Slide ${n + 1}`}
            aria-current={i === n}
            className={`h-[3px] transition-all ${i === n ? "w-10" : "w-5 opacity-40"} ${i === 1 ? "bg-white" : "bg-foreground"}`}
          />
        ))}
        <button type="button" onClick={() => go(-1)} aria-label={zh ? "上一張" : "Previous"} className={`hidden sm:flex w-10 h-10 items-center justify-center border ${i === 1 ? "border-white/30 text-white" : "border-foreground/20 bg-background/70 backdrop-blur"}`}>
          <ArrowLeft className="w-4 h-4" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label={zh ? "下一張" : "Next"} className={`hidden sm:flex w-10 h-10 items-center justify-center border ${i === 1 ? "border-white/30 text-white" : "border-foreground/20 bg-background/70 backdrop-blur"}`}>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default HeroSlider;
