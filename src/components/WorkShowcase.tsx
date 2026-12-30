import { useState } from "react";
import { Link } from "react-router-dom";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  APPS, BRANDS, PRINTS, TYPE_COUNTS, VIDEOS, WORK_TYPES, appIcon,
  type AppWork, type BrandWork, type PrintWork, type WorkTypeId,
} from "@/data/workTypes";

/** Big type index: the page's main way to move between kinds of work. */
export const WorkTypeIndex = ({ active, websites }: { active: WorkTypeId | null; websites: number | null }) => {
  const { lang } = useLanguage();
  return (
    <nav aria-label={lang === "zh" ? "作品類型" : "Type of work"} className="flex flex-wrap items-baseline gap-x-6 gap-y-3 md:gap-x-10 md:gap-y-4">
      {WORK_TYPES.map((t) => {
        const on = active === t.id;
        const count = t.id === "websites" ? websites : TYPE_COUNTS[t.id];
        return (
          <Link
            key={t.id}
            to={`/portfolio/${t.id}`}
            aria-current={on ? "page" : undefined}
            className={`group inline-flex items-start gap-1.5 py-1 font-display font-bold tracking-[-0.03em] leading-[1.15] text-[20px] sm:text-[26px] lg:text-[34px] transition-colors ${
              active && !on ? "text-foreground/60 hover:text-foreground" : "text-foreground"
            }`}
          >
            <span className={`bg-no-repeat bg-left-bottom transition-[background-size] duration-300 bg-[linear-gradient(hsl(var(--cta)),hsl(var(--cta)))] group-hover:bg-[length:100%_38%] ${on ? "bg-[length:100%_38%]" : "bg-[length:0%_38%]"}`}>
              {t.label[lang]}
            </span>
            {count !== null && <span className="font-sans text-[11px] md:text-[12px] font-medium tracking-normal tabular-nums text-muted-foreground">{count}</span>}
          </Link>
        );
      })}
    </nav>
  );
};

const Meta = ({ name, what, line, tag }: { name: string; what: string; line?: string; tag?: string }) => (
  <>
    <h3 className="font-display font-bold text-[20px] md:text-[24px] leading-[1.2] tracking-[-0.02em]">{name}</h3>
    <p className="mt-2 text-sm text-muted-foreground">{what}</p>
    {line && <p className="mt-5 text-base leading-[1.65] text-foreground/80 max-w-sm">{line}</p>}
    {tag && <span className="mt-4 inline-block border border-foreground/40 px-2.5 py-1 text-xs">{tag}</span>}
  </>
);

const BrandRow = ({ item, flip }: { item: BrandWork; flip: boolean }) => {
  const { lang } = useLanguage();
  const text = <Meta name={item.name} what={item.what[lang]} line={item.line[lang]} tag={item.tag?.[lang]} />;
  return (
    <article id={item.slug} className="scroll-mt-32 grid gap-6 lg:grid-cols-12 lg:gap-10 py-10 md:py-14 border-t border-border first:border-t-0 first:pt-0">
      <div className={`lg:col-span-3 lg:self-end ${flip ? "lg:order-2" : ""}`}>{text}</div>
      {item.wide ? (
        <div className="lg:col-span-9 grid gap-2 md:gap-3 sm:grid-cols-2">
          {item.images.map((src, i) => (
            <img key={src} src={src} width={1200} height={840} loading="lazy" decoding="async" alt={`${item.name} logo direction ${i + 1}`} className="block h-auto w-full" />
          ))}
        </div>
      ) : (
        <div className="lg:col-span-9 grid grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
          {item.images.map((src, i) => (
            <div key={src} className={`overflow-hidden bg-muted ${i === 0 ? "col-span-2 lg:col-span-1" : ""}`}>
              <img src={src} width={900} height={1125} loading="lazy" decoding="async" alt={`${item.name} brand identity ${i + 1}`} className="block h-auto w-full transition-transform duration-700 ease-out motion-safe:hover:scale-[1.03]" />
            </div>
          ))}
        </div>
      )}
    </article>
  );
};

export const BrandingShowcase = ({ limit }: { limit?: number }) => (
  <div>{BRANDS.slice(0, limit).map((b, i) => <BrandRow key={b.slug} item={b} flip={i % 2 === 1} />)}</div>
);

export const PrintShowcase = () => {
  const { lang } = useLanguage();
  const [open, setOpen] = useState<{ src: string; name: string } | null>(null);
  const piece = (p: PrintWork, i: number) => {
    const im = p.images[i];
    return (
      <button
        key={im.src}
        type="button"
        onClick={() => setOpen({ src: im.src, name: p.name })}
        aria-label={`${lang === "zh" ? "放大" : "Enlarge"}: ${p.name} ${i + 1}`}
        className="block w-full cursor-zoom-in shadow-[0_18px_40px_-18px_hsl(var(--foreground)/0.45)] transition-transform duration-300 motion-safe:hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
      >
        <img src={im.src} width={im.w} height={im.h} loading="lazy" decoding="async" alt={`${p.name} ${p.what.en.toLowerCase()} ${i + 1}`} className="block h-auto w-full" />
      </button>
    );
  };
  const cap = (p: PrintWork) => (
    <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <h3 className="font-display font-bold text-[17px] md:text-[19px] tracking-[-0.02em]">{p.name}</h3>
      <p className="text-sm text-muted-foreground">{p.what[lang]}</p>
    </div>
  );
  const [brochure, poster, ...cards] = PRINTS;
  return (
    <>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-16">
        <div className="lg:col-span-12">
          <div className="grid gap-3 md:gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">{piece(brochure, 0)}</div>
            {piece(brochure, 1)}
            {piece(brochure, 2)}
          </div>
          {cap(brochure)}
        </div>
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-[420px] lg:max-w-none">{piece(poster, 0)}{cap(poster)}</div>
        </div>
        <div className="lg:col-span-7 grid content-between gap-12">
          {cards.map((p) => <div key={p.slug}>{piece(p, 0)}{cap(p)}</div>)}
        </div>
      </div>
      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-[94vw] w-auto max-h-[94vh] overflow-auto border-0 p-3 sm:p-4">
          <DialogTitle className="sr-only">{open?.name}</DialogTitle>
          {open && <img src={open.src} alt={open.name} className="block h-auto w-auto max-w-full mx-auto sm:max-h-[88vh]" />}
        </DialogContent>
      </Dialog>
    </>
  );
};

export const VideoShowcase = () => {
  const { lang } = useLanguage();
  return (
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {VIDEOS.map((v) => (
        <figure key={v.slug} className="mx-auto w-full max-w-[400px]">
          <video controls playsInline preload="none" poster={v.poster} aria-label={`${v.name} ${v.what[lang]}`} className="block aspect-[9/16] w-full bg-foreground object-cover">
            <source src={v.src} type="video/mp4" />
          </video>
          <figcaption className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-display font-bold text-[17px] md:text-[19px] tracking-[-0.02em]">{v.name}</span>
            <span className="text-sm text-muted-foreground">{v.what[lang]}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
};

const AppPanel = ({ item, wide }: { item: AppWork; wide: boolean }) => {
  const { lang } = useLanguage();
  return (
    <article
      id={item.slug}
      style={{ backgroundColor: item.bg }}
      className={`scroll-mt-32 overflow-hidden flex flex-col px-6 pt-8 md:px-10 md:pt-10 ${item.dark ? "text-white" : "text-[#111]"} ${wide ? "md:col-span-2 lg:flex-row lg:items-start lg:gap-10" : ""}`}
    >
      <div className={wide ? "lg:w-[34%] lg:shrink-0 lg:pb-10 lg:self-center" : ""}>
        <div className="flex items-center gap-4">
          <img src={appIcon(item.slug)} width={56} height={56} alt="" loading="lazy" className="h-14 w-14 rounded-[13px]" />
          <h3 className="font-display font-bold text-[21px] md:text-[26px] tracking-[-0.02em] leading-[1.15] !text-inherit">{item.name}</h3>
        </div>
        <p className="mt-5 text-base md:text-lg leading-[1.55] max-w-md">{item.line[lang]}</p>
      </div>
      <div className="mt-8 lg:mt-10 flex flex-1 justify-center gap-3 md:gap-5 h-[330px] sm:h-[420px] lg:h-[480px]">
        {item.screens.slice(0, wide ? 3 : 2).map((src, i) => (
          <div
            key={src}
            className={`h-max w-[46%] max-w-[240px] shrink overflow-hidden rounded-[22px] md:rounded-[30px] border-[5px] md:border-[7px] border-[#111] bg-[#111] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.55)] ${i === 1 ? "mt-10 md:mt-14" : ""} ${i === 2 ? "hidden sm:block mt-3" : ""}`}
          >
            <img src={src} width={600} height={1298} loading="lazy" decoding="async" alt={`${item.name} app screen ${i + 1}`} className="block h-auto w-full rounded-[16px] md:rounded-[22px]" />
          </div>
        ))}
      </div>
    </article>
  );
};

export const AppShowcase = ({ limit }: { limit?: number }) => (
  <div className="grid gap-4 md:grid-cols-2 md:gap-6">
    {APPS.slice(0, limit).map((a, i) => <AppPanel key={a.slug} item={a} wide={i === 0} />)}
  </div>
);

export const WorkTypeBody = ({ type, limit }: { type: WorkTypeId; limit?: number }) =>
  type === "branding" ? <BrandingShowcase limit={limit} />
  : type === "print" ? <PrintShowcase />
  : type === "video" ? <VideoShowcase />
  : type === "apps" ? <AppShowcase limit={limit} />
  : null;
