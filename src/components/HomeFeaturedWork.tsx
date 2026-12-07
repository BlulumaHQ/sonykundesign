import { useMemo, useState } from "react";
import FeedPortfolioCard from "@/components/FeedPortfolioCard";
import { Skeleton } from "@/components/ui/skeleton";
import { usePortfolioFeed, type FeedItem } from "@/lib/portfolioFeed";
import { selectHomepageProjects } from "@/lib/homepagePortfolio";
import { useLanguage } from "@/i18n/LanguageContext";

/** Work-type tabs, matched against the CMS `services` field. Website work first. */
const TABS = [
  { id: "all", en: "All", zh: "全部", services: null },
  { id: "web", en: "Websites", zh: "網站", services: ["Website Design"] },
  { id: "brand", en: "Logo & Branding", zh: "Logo 與品牌", services: ["Logo Design", "Branding"] },
  { id: "print", en: "Print", zh: "印刷品", services: ["Marketing Materials"] },
] as const;

const matches = (item: FeedItem, services: readonly string[] | null) =>
  !services || (item.services ?? []).some((s) => services.includes(s));

/**
 * Homepage portfolio: 12 projects sampled from the CMS feed on each visit,
 * preferring projects starred as featured (same rotation as bluluma.com), filterable by work type.
 */
const HomeFeaturedWork = () => {
  const { lang } = useLanguage();
  const { items, loading, error } = usePortfolioFeed();
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("all");
  const services = TABS.find((t) => t.id === tab)?.services ?? null;
  const projects = useMemo(
    () => selectHomepageProjects(items.filter((i) => matches(i, services)), 12),
    [items, services],
  );
  const grid = "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  return (
    <div className="container-wide pb-14">
      <div role="tablist" aria-label={lang === "zh" ? "作品類型" : "Work type"} className="flex flex-wrap gap-2 mb-10 md:mb-12">
        {TABS.map((t) => {
          const count = t.services ? items.filter((i) => matches(i, t.services)).length : items.length;
          if (t.services && !loading && count === 0) return null;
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
              {t[lang]}
              {!loading && <span className="ml-2 opacity-50 tabular-nums">{count}</span>}
            </button>
          );
        })}
      </div>
      {loading ? (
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
