import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import { useLanguage } from "@/i18n/LanguageContext";
import { homeContent } from "@/i18n/pageContent";

/**
 * Homepage hero — Hero工廠 H03 Kinetic Statement.
 * One giant statement per slide, letter-by-letter entrances.
 * 01 designed (navy + dot field) · 02 Sony in the studio · 03 brand work · 04 free preview offer.
 * Header is fixed (81px mobile / 97px from md, incl. its border); the section pads below it.
 * Sizes (Hero工廠 round 2): phone max(440, min(560, 100svh − header − 120)),
 * tablet portrait min(70svh, 640), laptop/desktop min(80svh, 750, 100svh − header − 64) ≥ 460.
 */
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-201px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-161px)))]";

type L = "en" | "zh";

function Ctas({ primary, secondary }: { primary: { to: string; label: string }; secondary: { to: string; label: string } }) {
  return (
    <div data-hero-in className="flex flex-col gap-3 sm:flex-row">
      <Link
        to={primary.to}
        className="group inline-flex items-center justify-between gap-6 bg-cta px-6 py-3.5 md:py-4 text-[12px] uppercase tracking-[0.22em] text-cta-foreground transition-colors hover:bg-cta-hover"
      >
        {primary.label}
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>
      <Link
        to={secondary.to}
        className="group inline-flex items-center justify-between gap-6 border border-white/40 px-6 py-3.5 md:py-4 text-[12px] uppercase tracking-[0.22em] text-white transition-colors hover:border-white hover:bg-white hover:text-[#1d2836]"
      >
        {secondary.label}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

function Statement({
  eyebrow,
  title,
  body,
  ctas,
  main = false,
  stacked = false,
  meta,
}: {
  eyebrow: string;
  title: ReactNode;
  body: string;
  ctas: ReactNode;
  main?: boolean;
  stacked?: boolean; // phones: copy sits under the photo
  meta?: ReactNode;
}) {
  const H = main ? "h1" : "h2";
  return (
    <div className={`container-wide flex h-full flex-col justify-center pb-14 ${stacked ? "max-md:justify-end" : ""}`}>
      <p data-hero-in className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#FFD147] md:mb-7">
        {eyebrow}
      </p>
      <H
        data-hero-title
        className="max-w-[1100px] font-display text-[clamp(40px,min(7vw,11svh),108px)] font-medium leading-[0.98] tracking-[-0.035em] !text-white"
      >
        {title}
      </H>
      <p data-hero-in className="mt-5 max-w-[34rem] text-[15px] leading-[1.6] text-white/80 max-md:[@media(max-height:700px)]:hidden md:mt-8 md:text-lg md:leading-[1.7]">
        {body}
      </p>
      <div className="mt-6 md:mt-10">{ctas}</div>
      {meta}
    </div>
  );
}

const y = (s: string) => <span className="text-[#FFD147]">{s}</span>;

function buildSlides(lang: L): HeroSlide[] {
  const zh = lang === "zh";
  const c = homeContent.hero;
  const preview = { to: "/contact", label: c.ctaPrimary[lang] };
  const quote = { to: "/quote", label: c.ctaSecondary[lang] };
  return [
    {
      kind: "designed",
      canvas: "dots",
      reveal: "fade",
      textFx: "chars",
      content: (
        <Statement
          main
          eyebrow={c.eyebrow[lang]}
          title={zh ? <>每個設計，<br />{y("由我親自定稿。")}</> : <>Every design,<br />{y("signed off by me.")}</>}
          body={c.answer[lang]}
          ctas={<Ctas primary={preview} secondary={quote} />}
          meta={
            <div data-hero-in className="mt-8 hidden items-center gap-5 md:flex [@media(max-height:760px)]:!hidden text-[11px] uppercase tracking-[0.2em] text-white/60">
              <span>Sony Lin</span>
              <span className="h-px w-6 bg-white/30" />
              <span>{zh ? "20 年 · 500+ 網站" : "20 years · 500+ websites"}</span>
            </div>
          }
        />
      ),
    },
    {
      kind: "photo",
      src: "/images/sony-lin-design-studio-hero.webp",
      alt: zh ? "Sony Lin 在溫哥華設計工作室審閱品牌設計稿" : "Sony Lin reviewing brand work in his Vancouver design studio",
      pos: "65% 4%",
      posM: "82% 0%",
      topM: "max(30%, calc(100% - 382px))",
      reveal: "diagonal",
      textFx: "lines",
      content: (
        <Statement
          stacked
          eyebrow={zh ? "直接與我合作" : "You work with me"}
          title={zh ? <>沒有中間人。<br />{y("直接找我。")}</> : <>No middlemen.<br />{y("Just me.")}</>}
          body={
            zh
              ? "沒有業務、沒有客戶經理。從第一通電話到上線，都是我本人跟您溝通。"
              : "No account managers, no hand-offs. From the first call to launch day, you talk to the designer doing the work."
          }
          ctas={<Ctas primary={preview} secondary={{ to: "/services", label: zh ? "服務項目" : "Services" }} />}
        />
      ),
    },
    {
      kind: "photo",
      src: "/images/sonykun-website-design-ttop-laptop-phone.webp",
      alt: zh ? "Sonykun 設計的 TTOP 餐廳網站，顯示在筆電和手機上" : "TTOP restaurant website designed by Sonykun on a laptop and phone",
      reveal: "slices",
      textFx: "words",
      content: (
        <Statement
          eyebrow={zh ? "網站設計 · 500+ 個作品" : "Website design · 500+ built"}
          title={zh ? <>網站，<br />{y("要能帶來生意。")}</> : <>Sites that<br />{y("bring in business.")}</>}
          body={
            zh
              ? "餐廳、診所、髮廊、工程行。速度快、中英雙語、好更新，讓訪客變成電話和預約。"
              : "Restaurants, clinics, salons and trades. Fast, bilingual and easy to update, built to turn visitors into calls and bookings."
          }
          ctas={<Ctas primary={{ to: "/portfolio", label: zh ? "看所有作品" : "See all work" }} secondary={quote} />}
        />
      ),
    },
    {
      kind: "photo",
      src: "/images/sonykun-website-design-dental-desktop-tablet.webp",
      alt: zh ? "Sonykun 設計的牙醫診所網站，顯示在桌機螢幕和平板上" : "Dental clinic website designed by Sonykun on a desktop monitor and tablet",
      reveal: "circle",
      textFx: "chars",
      content: (
        <Statement
          eyebrow={zh ? "品牌識別 · 網站 · 印刷" : "Brand identity · Websites · Print"}
          title={zh ? <>品牌，<br />{y("一次到位。")}</> : <>Brands that<br />{y("look established.")}</>}
          body={
            zh
              ? "Logo、名片、菜單、海報到網站，同一套視覺，讓小生意一出場就有份量。"
              : "Logo, cards, menus, posters and the website — one consistent look that makes a small business feel like a sure thing."
          }
          ctas={<Ctas primary={{ to: "/portfolio", label: zh ? "看所有作品" : "See all work" }} secondary={quote} />}
        />
      ),
    },
    {
      kind: "photo",
      src: "/images/sonykun-website-design-salon-devices.webp",
      alt: zh ? "Sonykun 設計的髮廊和狗狗訓練網站，顯示在筆電、平板和手機上" : "Hair salon and dog training websites designed by Sonykun on a laptop, tablet and phone",
      reveal: "shutters",
      textFx: "blur",
      content: (
        <Statement
          eyebrow={zh ? "付款前先看預覽" : "Free preview before you pay"}
          title={zh ? <>先看設計，<br />{y("再決定。")}</> : <>See it first.<br />{y("Then decide.")}</>}
          body={
            zh
              ? "所有價格公開，每位客戶都一樣。單頁網站起價 $375 加幣。"
              : "Every price is public and every client pays the same. One-page sites from $375 CAD."
          }
          ctas={<Ctas primary={preview} secondary={{ to: "/pricing", label: zh ? "查看價格" : "See pricing" }} />}
        />
      ),
    },
  ];
}

const HeroSlider = () => {
  const { lang } = useLanguage();
  const l: L = lang === "zh" ? "zh" : "en";
  return (
    <div className="relative pt-[81px] md:pt-[97px]">
      <HeroStage
        key={l}
        slides={buildSlides(l)}
        className={`bg-[#1d2836] ${HERO_H}`}
        overlay="linear-gradient(90deg, rgba(20,28,40,0.94) 0%, rgba(20,28,40,0.88) 52%, rgba(20,28,40,0.42) 74%, rgba(20,28,40,0.15) 100%)"
        designedBg="radial-gradient(120% 100% at 85% 30%, #34465e 0%, #243245 45%, #18212d 100%)"
        canvasColor="#FFD147"
        accent="#FFD147"
        stackBg="#1d2836"
        intervalMs={7500}
      />
    </div>
  );
};

export default HeroSlider;
