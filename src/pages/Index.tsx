import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import WorkWall from "@/components/WorkWall";
import FeaturedRotator from "@/components/FeaturedRotator";
import HomeFeaturedWork from "@/components/HomeFeaturedWork";
import WhyDifferent from "@/components/WhyDifferent";
import { CompareSection, PrintSection } from "@/components/HomeCompareAndPrint";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqAccordion from "@/components/FaqAccordion";
import { useLanguage } from "@/i18n/LanguageContext";
import { homeContent, pageMeta, pageMetaZh, pricingContent } from "@/i18n/pageContent";
import { usePageMeta } from "@/hooks/usePageMeta";

/** Website packages in price order; names and prices come from the pricing page. */
const PLANS = ["One-Page Website", "Business Website", "Premium Website", "Custom Build"].map(
  (name) => pricingContent.website.cards.find((p) => p.title.en === name)!,
);

const Index = () => {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  usePageMeta({
    title: (zh ? pageMetaZh : pageMeta).home.title,
    description: (zh ? pageMetaZh : pageMeta).home.description,
    // LocalBusiness + FAQPage JSON-LD are written into the prerendered HTML (scripts/prerenderPlugin.ts).
  });
  const c = homeContent;

  // Links such as /#free-website-check: go to that section once the page has laid out.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const timers = [400, 1200].map((ms) => window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), ms));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="home">
      <Header />
      <main>
        {/* HERO: the headline, the offer, then the work edge to edge */}
        <section className="hero">
          <div className="container-wide">
            <h1>{zh ? <>{c.hero.headline.zh.split("\n")[0]}<br />{c.hero.headline.zh.split("\n")[1]}</> : c.hero.headline.en}</h1>
            <div className="hero-row">
              <p>{c.hero.subhead[lang]}</p>
              <div className="btns">
                <Link to="/contact" className="btn btn-y">{c.hero.ctaPrimary[lang]}<ArrowUpRight /></Link>
                <Link to="/quote" className="btn btn-l">{c.hero.ctaSecondary[lang]}</Link>
              </div>
            </div>
          </div>
          <WorkWall />
        </section>

        {/* WEBSITES: one at a time, hover glides down the whole page */}
        <section className="sec">
          <div className="container-wide"><FeaturedRotator /></div>
        </section>

        {/* PRICES: right after the first work */}
        <section className="prices">
          <div className="container-wide">
            <div className="prices-top">
              <h2>{zh ? "價格公開，付款前先看預覽。" : "Public prices. See it before you pay."}</h2>
              <Link to="/pricing" className="more">{zh ? "查看完整價格" : "See all prices"}<ArrowRight /></Link>
            </div>
            <ul>
              {PLANS.map((p) => (
                <li key={p.title.en}>
                  <Link to="/pricing">
                    <span>{p.title[lang]}</span>
                    <b>{p.price.replace("From ", "")}{p.price.startsWith("From") && <i>{zh ? "起" : "and up"}</i>}</b>
                    <em>{p.features[lang].find((f) => /\d+ (pages|頁)/.test(f) && !/SEO/.test(f))}</em>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ALL WORK (protected portfolio system) */}
        <section className="sec">
          <div className="container-wide split-head">
            <h2 className="heading-section">{c.portfolio.title[lang]}</h2>
            <Link to="/portfolio" className="more">{c.portfolio.cta[lang]}<ArrowRight /></Link>
          </div>
          <HomeFeaturedWork />
        </section>

        {/* WHO MADE ALL THAT */}
        <section className="about">
          <div className="about-pic"><img src="/images/sony-lin-vancouver-web-designer.webp" alt={zh ? "溫哥華網站設計師 Sony Lin" : "Sony Lin, web and brand designer in Vancouver"} width={900} height={900} loading="lazy" /></div>
          <div className="about-txt">
            <p className="about-say">
              {zh
                ? "二十年，五百多個網站。回你訊息的，就是設計師本人。沒有業務、沒有中間人，所有價格公開，每位客戶都一樣。"
                : "Twenty years. Five hundred websites. The person who answers your message is the designer — no account managers, no middlemen. Every price public, the same for every client."}
            </p>
            <p className="about-ans">{c.hero.answer[lang]}</p>
            <h2>{c.facts.title[lang]}</h2>
            <ul>{c.facts.items[lang].map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </section>

        {/* PROCESS */}
        <section className="sec">
          <div className="container-wide">
            <h2 className="heading-section">{c.process.title[lang]}</h2>
            <p className="lead">{c.process.subtext[lang]}</p>
            <ol className="steps">
              {c.process.steps.map((s, i) => (
                <li key={s.title.en}><b>{i + 1}</b><h3>{s.title[lang]}</h3><p>{s.body[lang]}</p></li>
              ))}
            </ol>
          </div>
        </section>

        {/* SERVICES */}
        <section className="sec svc">
          <div className="container-wide">
            <h2 className="heading-section">{c.services.title[lang]}</h2>
            <ul>
              {c.services.cards.map((raw) => {
                const s = raw as typeof raw & { badge?: { en: string; zh: string } };
                return (
                  <li key={s.title.en}>
                    <Link to={s.href}>
                      <h3>{s.title[lang]}{s.badge && <span>{s.badge[lang]}</span>}</h3>
                      <p>{s.body[lang]}</p>
                      <b>{s.price[lang]}</b>
                      <ArrowUpRight />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <PrintSection />
        <WhyDifferent />
        <CompareSection />

        {/* BUNDLE */}
        <section className="bundle">
          <div className="bundle-pic"><img src="/images/work/kaolin-branding-3.webp" alt={zh ? "Kaolin 品牌識別" : "Kaolin brand identity posters"} width={960} height={1200} loading="lazy" /></div>
          <div className="bundle-txt">
            <p>{c.bundle.eyebrow[lang]}</p>
            <h2>{c.bundle.title[lang]}</h2>
            <p>{c.bundle.body[lang]}</p>
            <ul>{c.bundle.checklist[lang].map((x) => <li key={x}>{x}</li>)}</ul>
            <Link to="/pricing" className="btn btn-d">{c.bundle.cta[lang]}<ArrowUpRight /></Link>
          </div>
        </section>

        <TestimonialsSection />

        {/* FAQ */}
        <section className="sec">
          <div className="container-wide">
            <h2 className="heading-section mb-12">{c.faq.title[lang]}</h2>
            <FaqAccordion items={c.faq.items.map((i) => ({ q: i.q[lang], a: i.a[lang] }))} />
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="final">
          <div className="container-wide">
            <h2>{c.finalCta.title[lang]}</h2>
            <div>
              <p>{c.finalCta.body[lang]}</p>
              <div className="btns">
                <Link to="/contact" className="btn btn-d">{c.finalCta.cta[lang]}<ArrowUpRight /></Link>
                <a href="tel:6042621168" className="btn btn-o">{zh ? "或致電 (604) 262-1168" : "Or call (604) 262-1168"}</a>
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
