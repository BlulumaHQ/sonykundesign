import { Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import FaqAccordion from "@/components/FaqAccordion";
import SplitTextReveal from "@/components/SplitTextReveal";
import LinePattern from "@/components/LinePattern";
import ScrollReveal from "@/components/ScrollReveal";
import ContactSection from "@/components/ContactSection";
import { useLanguage } from "@/i18n/LanguageContext";
import { subscription as c } from "@/data/designSubscription";

/**
 * Unlisted page (noindex, not in the menu or sitemap). Content: src/data/designSubscription.ts.
 * The form is the shared ContactSection, unchanged; the plan goes in the message.
 */
const DesignSubscription = () => {
  const { lang } = useLanguage();

  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section className="relative pt-36 md:pt-48 pb-16 md:pb-24 overflow-hidden">
          <LinePattern variant="light" />
          <div className="relative z-10 container-wide">
            <div className="flex items-end justify-between mb-10">
              <span className="eyebrow !mb-0">{c.hero.eyebrow[lang]}</span>
              <span className="hidden md:inline text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                {c.hero.side[lang]}
              </span>
            </div>
            <SplitTextReveal as="h1" text={c.hero.title[lang]} className="heading-hero" />
            <p data-reveal className="text-subtitle max-w-2xl mt-10 text-foreground/70">
              {c.hero.body[lang]}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <a
                href="#plan-form"
                className="btn-cta inline-flex items-center justify-center h-12 px-8 text-base font-medium rounded-xl"
              >
                {c.hero.cta[lang]}
              </a>
              <a
                href="#plans"
                className="inline-flex items-center justify-center h-12 px-8 text-base font-medium rounded-xl border border-foreground/30 hover:border-foreground transition-colors"
              >
                {c.hero.cta2[lang]}
              </a>
            </div>
          </div>
        </section>

        {/* PLANS */}
        <section id="plans" className="py-20 md:py-32 border-t border-border scroll-mt-24">
          <div className="container-wide">
            <div className="grid grid-cols-12 gap-6 md:gap-12 mb-12">
              <div className="col-span-12 md:col-span-3">
                <span className="eyebrow">01</span>
              </div>
              <div className="col-span-12 md:col-span-9">
                <h2 className="heading-section">{c.plans.title[lang]}</h2>
              </div>
            </div>
            <ol className="divide-y divide-border border-y border-border">
              {c.plans.rows.map((r, i) => (
                <li key={r.name} className="py-10 md:py-14 grid grid-cols-12 gap-6 md:gap-10 items-start">
                  <div className="col-span-12 md:col-span-1 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="col-span-12 md:col-span-4">
                    <h3 className="font-display text-2xl md:text-3xl leading-tight tracking-tight">{r.name}</h3>
                    <p className="text-sm text-muted-foreground leading-[1.7] mt-4 max-w-md">{r.tag[lang]}</p>
                  </div>
                  <div className="col-span-12 md:col-span-4">
                    <ul className="space-y-2.5">
                      {r.facts.map((f, j) => (
                        <li key={j} className="flex gap-3 text-sm leading-[1.7]">
                          <Check className="w-4 h-4 mt-[5px] shrink-0 text-secondary" strokeWidth={2.5} aria-hidden />
                          <span>{f[lang]}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-sm text-muted-foreground leading-[1.7] mt-5">
                      <span className="uppercase tracking-[0.18em] text-[11px] mr-2">{c.plans.notLabel[lang]}</span>
                      {r.not[lang]}
                    </p>
                  </div>
                  <div className="col-span-12 md:col-span-3 md:text-right">
                    <p className="font-display text-4xl md:text-5xl tracking-tight tabular-nums">
                      {r.price}
                      <span className="text-base font-normal text-muted-foreground tracking-normal">{c.plans.month[lang]}</span>
                    </p>
                    <p className="text-sm mt-3 tabular-nums">
                      <span className="text-muted-foreground">{c.plans.annualLabel[lang]}: </span>
                      {r.annual}
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-secondary mt-1">{c.plans.annualNote[lang]}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="grid grid-cols-12 gap-6 md:gap-12 mt-10">
              <p className="col-span-12 md:col-span-6 md:col-start-4 text-sm text-muted-foreground leading-[1.7]">
                {c.plans.turnaround[lang]}
              </p>
            </div>
            <div className="grid grid-cols-12 gap-6 md:gap-12 mt-6">
              <p className="col-span-12 md:col-span-6 md:col-start-4 text-sm text-muted-foreground leading-[1.7]">
                {c.plans.quoted[lang]}
              </p>
            </div>
          </div>
        </section>

        {/* TERMS */}
        <section className="relative bg-foreground text-background py-20 md:py-32 overflow-hidden">
          <LinePattern variant="dark" />
          <div className="relative z-10 container-wide">
            <span className="eyebrow !text-background/60">{c.terms.eyebrow[lang]}</span>
            <h2 className="heading-section !text-background mb-14 md:mb-20">{c.terms.title[lang]}</h2>
            <dl className="grid md:grid-cols-2 gap-x-16 gap-y-12">
              {c.terms.items.map((it, i) => (
                <div key={i} className="border-t border-background/25 pt-6">
                  <dt className="font-display text-xl md:text-2xl leading-snug tracking-tight">{it.h[lang]}</dt>
                  <dd className="mt-4 text-[15px] leading-[1.75] text-background/75">{it.p[lang]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-20 md:py-32">
          <div className="container-wide">
            <div className="grid grid-cols-12 gap-6 md:gap-12 mb-12">
              <div className="col-span-12 md:col-span-3">
                <span className="eyebrow">02</span>
              </div>
              <div className="col-span-12 md:col-span-9">
                <h2 className="heading-section">{c.steps.title[lang]}</h2>
              </div>
            </div>
            <ol className="grid md:grid-cols-3 gap-10 md:gap-12">
              {c.steps.items.map((s, i) => (
                <li key={i}>
                  <ScrollReveal delay={i * 0.08}>
                    <span className="font-display text-5xl tracking-tight text-secondary tabular-nums">{i + 1}</span>
                    <h3 className="font-display text-xl md:text-2xl mt-4 mb-3 tracking-tight">{s.h[lang]}</h3>
                    <p className="text-muted-foreground leading-[1.75]">{s.p[lang]}</p>
                  </ScrollReveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 md:py-32 bg-muted border-t border-border">
          <div className="container-wide grid grid-cols-12 gap-8 md:gap-16">
            <div className="col-span-12 md:col-span-4 md:sticky md:top-32 md:self-start">
              <span className="eyebrow">{c.faq.eyebrow[lang]}</span>
              <h2 className="heading-section">{c.faq.title[lang]}</h2>
            </div>
            <div className="col-span-12 md:col-span-8">
              <FaqAccordion items={c.faq.items.map((it) => ({ q: it.q[lang], a: it.a[lang] }))} />
            </div>
          </div>
        </section>

        {/* FORM (shared contact form, unchanged) */}
        <section id="plan-form" className="scroll-mt-24 pt-6">
          <div className="container-wide">
            <p className="max-w-[680px] mx-auto text-body pt-14 md:pt-20 -mb-6">{c.form.note[lang]}</p>
          </div>
          <ContactSection source="sonykundesign.com design-subscription" />
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default DesignSubscription;
