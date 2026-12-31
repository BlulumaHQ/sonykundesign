import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import NotFound from "@/pages/NotFound";
import { insights, type Block } from "@/data/insights";
import { useLanguage } from "@/i18n/LanguageContext";

const bold = (s: string) => s.split(/\*\*([^*]+)\*\*/).map((p, i) => (i % 2 ? <strong key={i} className="font-semibold text-foreground">{p}</strong> : p));
const day = (iso: string, zh: boolean) => new Date(iso).toLocaleDateString(zh ? "zh-TW" : "en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

const Body = ({ b }: { b: Block }) => {
  if (b.t === "h") return <h2 className="font-display text-[24px] md:text-[32px] leading-[1.25] tracking-[-0.02em] mt-14 mb-4">{b.x}</h2>;
  if (b.t === "p") return <p className="text-[17px] md:text-[18px] leading-[1.8] text-foreground/75 mb-5">{bold(b.x)}</p>;
  if (b.t === "ul")
    return (
      <ul className="border-t border-border my-6">
        {b.items.map((x) => <li key={x} className="border-b border-border py-3.5 text-[17px] leading-[1.6] text-foreground/80">{bold(x)}</li>)}
      </ul>
    );
  return null;
};

/** /insights: every article, newest first. */
export const InsightsIndex = () => {
  const zh = useLanguage().lang === "zh";
  return (
    <>
      <Header />
      <main className="container-wide pt-36 md:pt-48 pb-24 md:pb-36">
        <h1 className="heading-section max-w-4xl">{zh ? "寫給小店老闆的網站文章" : "Website advice for small business owners"}</h1>
        <div className="mt-14 md:mt-20">
          {insights.map((a) => {
            const c = zh ? a.zh : a.en;
            return (
              <Link key={a.slug} to={`/insights/${a.slug}`} className="group grid md:grid-cols-12 gap-6 md:gap-12 items-center border-t border-border pt-8">
                <img src={a.cover.src} width={a.cover.w} height={a.cover.h} alt={a.cover.alt[zh ? "zh" : "en"]} className="md:col-span-7 w-full h-auto" />
                <div className="md:col-span-5">
                  <p className="text-sm text-muted-foreground">{day(a.date, zh)}</p>
                  <h2 className="font-display text-[26px] md:text-[38px] leading-[1.2] tracking-[-0.02em] mt-3 group-hover:opacity-70 transition-opacity">{c.title}</h2>
                  <p className="text-body mt-4">{c.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

/** /insights/:slug */
export const InsightArticle = () => {
  const { slug } = useParams();
  const zh = useLanguage().lang === "zh";
  const a = insights.find((x) => x.slug === slug);
  if (!a) return <NotFound />;
  const c = zh ? a.zh : a.en;
  return (
    <>
      <Header />
      <main>
        <article className="pt-36 md:pt-48">
          <div className="container-wide">
            <p className="text-sm text-muted-foreground"><Link to="/insights" className="underline underline-offset-4 hover:text-foreground">{zh ? "文章" : "Insights"}</Link> / {day(a.date, zh)}</p>
            <h1 className="heading-section max-w-5xl mt-5">{c.title}</h1>
            <img src={a.cover.src} width={a.cover.w} height={a.cover.h} alt={a.cover.alt[zh ? "zh" : "en"]} className="w-full h-auto max-h-[720px] object-cover object-[50%_5%] mt-10 md:mt-14" />
          </div>
          <div className="mx-auto max-w-[720px] px-6 pt-12 md:pt-16 pb-24 md:pb-32">
            {c.blocks.map((b, i) => <Body key={i} b={b} />)}
          </div>
        </article>
        <section className="bg-muted border-t border-border py-20 md:py-28">
          <div className="container-wide grid md:grid-cols-[1fr_auto] gap-10 items-end">
            <div>
              <h2 className="font-display text-[32px] md:text-[56px] leading-[1.15] tracking-[-0.02em]">{zh ? "想找人幫你看一眼？" : "Want a second pair of eyes?"}</h2>
              <p className="mt-5 text-lg text-foreground/70 max-w-xl leading-[1.6]">{zh ? "把網址傳給我，我免費幫你檢查，告訴你最該先修哪裡。" : "Send me your address and I'll check it for free and tell you what I'd fix first."}</p>
            </div>
            <Link to="/#free-website-check" className="group inline-flex items-center gap-4 bg-foreground text-background px-8 py-5 rounded-full text-base font-medium hover:bg-foreground/90">
              {zh ? "免費網站健檢" : "Free website check"}
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};
