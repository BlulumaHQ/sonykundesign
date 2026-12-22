import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import LinePattern from "@/components/LinePattern";
import HomeWireframe from "@/components/HomeWireframe";
import NotFound from "@/pages/NotFound";
import { useLanguage } from "@/i18n/LanguageContext";
import { usePageMeta } from "@/hooks/usePageMeta";
import { GUIDE_BASE, guideBySlug, guideContactLink, guideHub, guideIndustries, type GuideIndustry } from "@/data/websiteGuide";

/** 行業網站指南（只有中文）：入口頁 + 5 個行業頁。 */
const H2 = "text-[28px] md:text-[42px] leading-[1.3] font-bold text-balance";
const H1 = "text-[36px] sm:text-[48px] md:text-[60px] xl:text-[72px] !leading-[1.25] !font-black text-balance";

/** 標題只在「|」換行，避免把「網站」拆成兩行。 */
const Phrases = ({ text }: { text: string }) => (
  <>
    {text.split("|").map((p) => (
      <span key={p} className="inline-block">{p}</span>
    ))}
  </>
);

type CtaSpot = "top" | "middle" | "bottom";
const Cta = ({ campaign, spot, label }: { campaign: string; spot: CtaSpot; label: string }) => (
  <Link
    to={guideContactLink(campaign, spot)}
    className="group inline-flex items-center justify-between gap-5 bg-cta text-cta-foreground px-6 py-4 text-base font-bold hover:bg-cta-hover active:scale-[0.98] transition"
  >
    <span><Phrases text={label.replace("，", "，|")} /></span>
    <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
  </Link>
);

const MiddleCta = ({ campaign, label, text }: { campaign: string; label: string; text: string }) => (
  <aside className="bg-foreground text-background">
    <div className="container-wide py-10 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <p className="text-lg md:text-xl max-w-2xl">{text}</p>
      <Cta campaign={campaign} spot="middle" label={label} />
    </div>
  </aside>
);

const BottomCta = ({ campaign, label, text }: { campaign: string; label: string; text: string }) => (
  <section className="bg-[hsl(var(--muted))] border-t border-border">
    <div className="container-wide py-16 md:py-24 grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-end">
      <div>
        <h2 className={H2}>我用 15 分鐘，陪你看一遍</h2>
        <p className="mt-5 text-base md:text-lg text-foreground/75 max-w-2xl">{text}</p>
        <p className="mt-3 text-sm text-muted-foreground">填聯絡表單就可以，我會在 1–2 個工作天內回覆，跟你約時間。</p>
      </div>
      <Cta campaign={campaign} spot="bottom" label={label} />
    </div>
  </section>
);

const IndustryTiles = ({ exclude, small }: { exclude?: string; small?: boolean }) => {
  const items = guideIndustries.filter((g) => g.slug !== exclude);
  return (
    <ul className={`grid gap-4 md:gap-6 ${small ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-6"}`}>
      {items.map((g, i) => (
        <li key={g.slug} className={small ? "" : i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
          <Link to={`${GUIDE_BASE}/${g.slug}`} className="group flex h-full flex-col border border-border bg-white hover:border-foreground transition-colors">
            {!small && (
              <div className="bg-slate/20 px-6 pt-6 overflow-hidden">
                <div className={`mx-auto max-w-[280px] overflow-hidden ${i < 2 ? "lg:max-w-[340px]" : ""}`}>
                  <HomeWireframe slug={g.slug} name={g.name} crop />
                </div>
              </div>
            )}
            <div className={`flex flex-1 items-start justify-between gap-4 ${small ? "p-4 md:p-5" : "p-5 md:p-6"}`}>
              <div>
                <h3 className={small ? "text-lg" : "text-2xl"}>{g.name}</h3>
                {!small && <p className="mt-2 text-[15px] text-foreground/70">{g.teaser}</p>}
              </div>
              <ArrowUpRight className="mt-1.5 w-5 h-5 shrink-0 text-slate transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
};

const Hub = () => {
  usePageMeta(guideHub.meta);
  return (
    <>
      <section className="relative pt-32 md:pt-44 pb-14 md:pb-20 overflow-hidden">
        <LinePattern variant="light" />
        <div className="container-wide relative z-10">
          <h1 className={`${H1} max-w-5xl`}><Phrases text={guideHub.h1} /></h1>
          <p className="mt-6 md:mt-8 text-base md:text-lg text-foreground/75 max-w-2xl">{guideHub.answer}</p>
          <div className="mt-8">
            <Cta campaign="hub" spot="top" label={guideHub.cta} />
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 border-t border-border">
        <div className="container-wide">
          <h2 className={H2}>{guideHub.listTitle}</h2>
          <div className="mt-8 md:mt-10">
            <IndustryTiles />
          </div>
          <p className="mt-5 text-sm text-muted-foreground">圖是我畫的排版示意，不是真實客戶的網站。</p>
        </div>
      </section>

      <MiddleCta campaign="hub" label={guideHub.cta} text="你的行業不在上面，或是不確定從哪裡開始，直接問我。" />

      <section className="py-16 md:py-24">
        <div className="container-wide grid lg:grid-cols-12 gap-8 lg:gap-16">
          <h2 className={`${H2} lg:col-span-4`}>{guideHub.basicsTitle}</h2>
          <dl className="lg:col-span-8 border-t border-foreground">
            {guideHub.basics.map((b) => (
              <div key={b.t} className="grid md:grid-cols-[220px_1fr] gap-1 md:gap-8 py-5 border-b border-border">
                <dt className="text-lg font-bold">{b.t}</dt>
                <dd className="text-foreground/75 leading-[1.85]">{b.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <BottomCta campaign="hub" label={guideHub.cta} text={guideHub.closing} />
    </>
  );
};

const Industry = ({ g }: { g: GuideIndustry }) => {
  usePageMeta(g.meta);
  return (
    <>
      {/* 結論先講 */}
      <section className="relative pt-28 md:pt-40 pb-12 md:pb-20 overflow-hidden">
        <LinePattern variant="light" />
        <div className="container-wide relative z-10">
          <nav aria-label="麵包屑" className="text-sm mb-6 md:mb-8">
            <Link to={GUIDE_BASE} className="inline-block py-2 text-muted-foreground underline underline-offset-4 hover:text-foreground">各行業網站指南</Link>
            <span className="mx-2 text-muted-foreground" aria-hidden="true">/</span>
            <span aria-current="page">{g.name}</span>
          </nav>
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-7">
              <h1 className={H1}><Phrases text={g.h1} /></h1>
              <p className="mt-6 text-base md:text-lg text-foreground/75 max-w-2xl">{g.answer}</p>
              <div className="mt-8">
                <Cta campaign={g.slug} spot="top" label={g.cta} />
              </div>
            </div>
            <div className="lg:col-span-5 bg-foreground text-background p-6 md:p-8">
              <h2 className="!text-background text-xl">第一個畫面要有</h2>
              <ul className="mt-4 divide-y divide-white/15 border-t border-white/15">
                {g.first.map((f) => (
                  <li key={f} className="py-3.5 text-[17px] leading-[1.6]">{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 必備頁面 */}
      <section className="py-14 md:py-24 border-t border-border">
        <div className="container-wide">
          <h2 className={H2}>{g.pagesTitle}</h2>
          <div className="mt-8 md:mt-10 border-t border-foreground">
            <div className="hidden md:grid grid-cols-[200px_1fr_1.25fr] gap-8 py-3 text-sm text-muted-foreground border-b border-border" aria-hidden="true">
              <span>頁面</span>
              <span>{g.visitor}來找什麼</span>
              <span>你要先準備</span>
            </div>
            {g.pages.map((p) => (
              <div key={p.name} className="grid md:grid-cols-[200px_1fr_1.25fr] gap-2 md:gap-8 py-5 md:py-6 border-b border-border">
                <h3 className="text-xl">{p.name}</h3>
                <p className="text-foreground/75">
                  <span className="md:sr-only block text-sm text-muted-foreground">{g.visitor}來找什麼</span>
                  {p.why}
                </p>
                <p className="mt-1 md:mt-0">
                  <span className="md:sr-only block text-sm text-muted-foreground">你要先準備</span>
                  {p.prep}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-foreground/75">{g.later}</p>
        </div>
      </section>

      <MiddleCta campaign={g.slug} label={g.cta} text="對完清單，不確定自己缺哪幾項？把網址傳給我，我幫你對。" />

      {/* 首頁線框示意 */}
      <section className="py-14 md:py-24">
        <div className="container-wide grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <figure className="lg:col-span-5 bg-slate/20 p-6 sm:p-10">
            <div className="mx-auto max-w-[340px] border border-foreground">
              <HomeWireframe slug={g.slug} name={g.name} />
            </div>
            <figcaption className="mt-4 text-center text-sm text-foreground/70">示意圖，我自己畫的，不是真實客戶的網站。</figcaption>
          </figure>
          <div className="lg:col-span-7">
            <h2 className={H2}>{g.wireTitle}</h2>
            <p className="mt-4 text-foreground/75 max-w-2xl">{g.wireIntro}</p>
            <ol className="mt-8 border-t border-foreground">
              {g.wireNotes.map((n, i) => (
                <li key={n.t} className="grid grid-cols-[32px_1fr] gap-4 py-4 border-b border-border">
                  <span className="mt-0.5 w-7 h-7 rounded-full bg-foreground text-background text-sm font-bold flex items-center justify-center" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="text-lg">{n.t}</h3>
                    <p className="mt-1 text-foreground/75">{n.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 這一行才有的問題 */}
      <section className="py-14 md:py-24 bg-white border-y border-border">
        <div className="container-wide">
          <h2 className={H2}><Phrases text={g.special.title} /></h2>
          <p className="mt-4 text-foreground/75 max-w-3xl">{g.special.intro}</p>
          <table className="mt-8 w-full text-left block md:table">
            <thead className="sr-only md:not-sr-only md:table-header-group">
              <tr className="border-b border-foreground">
                {g.special.head.map((h) => (
                  <th key={h} scope="col" className="py-3 pr-8 text-sm font-medium text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="block md:table-row-group border-t border-foreground md:border-t-0">
              {g.special.rows.map(([a, b, c]) => (
                <tr key={a} className="block md:table-row border-b border-border py-5 md:py-0 align-top">
                  <th scope="row" className="block md:table-cell md:w-[22%] md:py-5 md:pr-8 text-lg font-bold align-top">{a}</th>
                  <td className="block md:table-cell md:w-[36%] mt-2 md:py-5 md:pr-8 text-foreground/75 leading-[1.85] align-top">
                    <span className="md:hidden block text-sm text-muted-foreground" aria-hidden="true">{g.special.head[1]}</span>
                    {b}
                  </td>
                  <td className="block md:table-cell mt-3 md:py-5 leading-[1.85] align-top">
                    <span className="md:hidden block text-sm text-muted-foreground" aria-hidden="true">{g.special.head[2]}</span>
                    {c}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {g.special.note && <p className="mt-5 text-sm text-muted-foreground">{g.special.note}</p>}
        </div>
      </section>

      {/* 踩雷 */}
      <section className="py-14 md:py-24">
        <div className="container-wide grid lg:grid-cols-12 gap-8 lg:gap-16">
          <h2 className={`${H2} lg:col-span-4 lg:sticky lg:top-32 lg:self-start`}>{g.pitfallsTitle}</h2>
          <ul className="lg:col-span-8 border-t border-foreground">
            {g.pitfalls.map((p) => (
              <li key={p.t} className="py-5 md:py-6 border-b border-border">
                <h3 className="text-xl">{p.t}</h3>
                <p className="mt-2 text-foreground/75 max-w-2xl">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BottomCta campaign={g.slug} label={g.cta} text={g.closing} />

      <section className="py-12 md:py-16 border-t border-border">
        <div className="container-wide">
          <h2 className="text-xl mb-5">看其他行業</h2>
          <IndustryTiles exclude={g.slug} small />
        </div>
      </section>
    </>
  );
};

const WebsiteGuide = () => {
  const { slug } = useParams();
  const { lang } = useLanguage();
  const g = guideBySlug(slug);
  if (slug && !g) return <NotFound />;

  return (
    <>
      <Header />
      <main>
        {lang === "zh" ? (
          g ? <Industry key={g.slug} g={g} /> : <Hub />
        ) : (
          <section className="container-wide pt-44 pb-32">
            <h1 className="heading-section">This guide is in Chinese only.</h1>
            <p className="mt-6">
              {/* Full page load: the language comes from the URL prefix. */}
              <a href={`/zh${GUIDE_BASE}${g ? `/${g.slug}` : ""}`} lang="zh-Hant" className="underline underline-offset-4">看中文版</a>
            </p>
          </section>
        )}
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default WebsiteGuide;
