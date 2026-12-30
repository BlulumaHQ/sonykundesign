import { useMemo, useState } from "react";
import FeedPortfolioCard from "@/components/FeedPortfolioCard";
import { Skeleton } from "@/components/ui/skeleton";
import { usePortfolioFeed } from "@/lib/portfolioFeed";
import { Link } from "react-router-dom";
import { APPS, BRANDS, PRINTS, TYPE_COUNTS, VIDEOS, WORK_TYPES, type WorkTypeId } from "@/data/workTypes";
import { selectHomepageProjects } from "@/lib/homepagePortfolio";
import { useLanguage } from "@/i18n/LanguageContext";

/** Work-type tabs. Websites come from the CMS; the other kinds from src/data/workTypes.ts. */
const CRAFT: Record<Exclude<WorkTypeId, "websites">, { key: string; name: string; what: { en: string; zh: string }; src: string; bg?: string; whole?: boolean; hash?: boolean }[]> = {
  branding: BRANDS.slice(0, 4).map((b) => ({ key: b.slug, name: b.name, what: b.what, src: b.images[0], hash: true })),
  print: PRINTS.filter((p) => !p.wide).map((p) => ({ key: p.slug, name: p.name, what: p.what, src: p.src, hash: true })),
  video: VIDEOS.map((v) => ({ key: v.slug, name: v.name, what: v.what, src: v.poster })),
  apps: APPS.slice(0, 4).map((a) => ({ key: a.slug, name: a.name, what: a.line, src: a.screens[0], bg: a.bg, whole: true, hash: true })),
};

/**
 * Homepage portfolio: 12 projects sampled from the CMS feed on each visit,
 * preferring projects starred as featured (same rotation as bluluma.com), filterable by work type.
 */
const HomeFeaturedWork = () => {
  const { lang } = useLanguage();
  const { items, loading, error } = usePortfolioFeed();
  const [tab, setTab] = useState<WorkTypeId>("websites");
  const projects = useMemo(() => selectHomepageProjects(items, 12), [items]);
  const grid = "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  return (
    <div className="container-wide pb-14">
      <div role="tablist" aria-label={lang === "zh" ? "作品類型" : "Work type"} className="flex flex-wrap gap-2 mb-10 md:mb-12">
        {WORK_TYPES.map((t) => {
          const count = t.id === "websites" ? (loading || error ? null : items.length) : TYPE_COUNTS[t.id];
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 text-[12px] uppercase tracking-[0.16em] border transition-colors ${
                active ? "bg-foreground text-background border-foreground" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              }`}
            >
              {t.label[lang]}
              {count !== null && <span className="ml-2 opacity-60 tabular-nums">{count}</span>}
            </button>
          );
        })}
      </div>
      {tab !== "websites" ? (
        <>
          <div className={grid}>
            {CRAFT[tab].map((c) => (
              <Link key={c.key} to={`/portfolio/${tab}${c.hash ? `#${c.key}` : ""}`} className="feed-portfolio-card block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4">
                <div className="aspect-[4/5] overflow-hidden bg-muted" style={c.bg ? { backgroundColor: c.bg } : undefined}>
                  <img src={c.src} alt={`${c.name} ${c.what[lang]}`} loading="lazy" decoding="async" className={`h-full w-full ${c.whole ? "object-contain p-6" : "object-cover object-top"}`} />
                </div>
                <p className="mt-5 font-display text-lg font-medium tracking-tight">{c.name}</p>
                <p className="mt-1.5 text-sm text-muted-foreground">{c.what[lang]}</p>
              </Link>
            ))}
          </div>
          <Link to={`/portfolio/${tab}`} className="mt-10 inline-block text-sm font-medium border-b-2 border-[hsl(var(--cta))] pb-1">
            {lang === "zh" ? "看這一類的全部作品" : "See everything in this group"} →
          </Link>
        </>
      ) : loading ? (
        <div className={grid} aria-busy="true">
          {Array.from({ length: 12 }, (_, i) => <Skeleton key={i} className="aspect-[4/5] rounded-xl" />)}
        </div>
      ) : error || projects.length === 0 ? (
        <p className="py-10 text-center text-muted-foreground">
          {lang === "zh" ? "作品暫時無法載入，請查看完整作品集。" : "Projects couldn't load right now — view the full portfolio below."}
        </p>
      ) : (
        <div className={grid}>
          {projects.map((item) => <FeedPortfolioCard key={item.id} item={item} />)}
        </div>
      )}
    </div>
  );
};

export default HomeFeaturedWork;
