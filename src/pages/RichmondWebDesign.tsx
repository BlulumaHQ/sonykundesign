import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import FaqAccordion from "@/components/FaqAccordion";
import SplitTextReveal from "@/components/SplitTextReveal";
import LinePattern from "@/components/LinePattern";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { servicesContent } from "@/i18n/pageContent";
import { richmondContent as c, richmondMeta } from "@/data/richmondPage";
import { usePageMeta } from "@/hooks/usePageMeta";

/** Local landing page: website design for Richmond, BC small businesses. */
const RichmondWebDesign = () => {
  const { lang } = useLanguage();
  const isZh = lang === "zh";
  usePageMeta(richmondMeta[lang]);
  const cta = servicesContent.bottomCta;

  return (
    <>
      <Header />
      <main>
        {/* HERO — answer-first */}
        <section className="relative pt-40 md:pt-52 pb-16 md:pb-28 overflow-hidden">
          <LinePattern variant="light" />
          <div className="relative z-10">
            <div className="container-wide">
              <span className="eyebrow">{c.eyebrow[lang]}</span>
              <SplitTextReveal as="h1" text={c.h1[lang]} className="heading-hero" />
              <p data-reveal className="text-subtitle max-w-2xl mt-10 text-foreground/70">
                {c.answer[lang]}
              </p>
            </div>
          </div>
        </section>

        {/* KEY FACTS */}
        <section className="py-24 md:py-32 border-t border-border">
          <div className="container-wide grid grid-cols-12 gap-8 md:gap-16">
            <div className="col-span-12 md:col-span-4">
              <span className="eyebrow">{isZh ? "關於" : "About"}</span>
              <h2 className="heading-section">{c.factsTitle[lang]}</h2>
            </div>
            <div className="col-span-12 md:col-span-8">
              <ul className="divide-y divide-border border-y border-border">
                {c.facts[lang].map((f, i) => (
                  <li key={i} className="py-4 flex items-baseline gap-5 text-foreground">
                    <span className="text-[11px] tabular-nums text-muted-foreground w-6">{String(i + 1).padStart(2, "0")}</span>
                    <span className="leading-[1.6]">{f}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-x-6 gap-y-3 pt-8">
                <Link to="/services" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] border-b border-foreground pb-1 hover:opacity-70">
                  {isZh ? "服務項目 →" : "Services →"}
                </Link>
                <Link to="/pricing" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] border-b border-foreground pb-1 hover:opacity-70">
                  {isZh ? "查看完整價格 →" : "See full pricing →"}
                </Link>
                <Link to="/portfolio" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] border-b border-foreground pb-1 hover:opacity-70">
                  {isZh ? "看作品集 →" : "See our work →"}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* RICHMOND CASE */}
        <section className="py-24 md:py-32 bg-muted border-t border-border">
          <div className="container-wide grid md:grid-cols-[1fr_auto] gap-10 items-end">
            <div>
              <span className="eyebrow">{isZh ? "作品" : "Work"}</span>
              <h2 className="font-display text-[32px] md:text-[56px] leading-[1.05] tracking-[-0.025em] max-w-2xl">{c.caseTitle[lang]}</h2>
              <p className="text-body mt-6 max-w-xl">{c.caseBody[lang]}</p>
            </div>
            <Link to="/case-study/one-park-home" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] border-b border-foreground pb-1 hover:opacity-70 self-end">
              {c.caseLink[lang]}
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 md:py-32">
          <div className="container-wide grid grid-cols-12 gap-8 md:gap-16">
            <div className="col-span-12 md:col-span-4 md:sticky md:top-32 md:self-start">
              <span className="eyebrow">{isZh ? "常見問題" : "FAQ"}</span>
              <h2 className="heading-section">{c.faqTitle[lang]}</h2>
            </div>
            <div className="col-span-12 md:col-span-8">
              <FaqAccordion items={c.faq.map((item) => ({ q: item.q[lang], a: item.a[lang] }))} />
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="bg-foreground text-background py-32 md:py-48">
          <div className="container-wide">
            <h2 className="font-display text-[40px] sm:text-[64px] md:text-[96px] lg:text-[120px] leading-[0.95] tracking-[-0.035em] mb-12">
              {cta.title[lang]}
            </h2>
            <div className="grid md:grid-cols-[1fr_auto] gap-10 items-end max-w-5xl">
              <p className="text-lg md:text-xl text-background/65 max-w-xl leading-[1.6]">{cta.body[lang]}</p>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-4 bg-background text-foreground px-8 py-5 rounded-full text-[12px] uppercase tracking-[0.22em] hover:bg-background/90"
              >
                {cta.cta[lang]}
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default RichmondWebDesign;
