import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

type Cell = { en: string; zh: string; good?: boolean; bad?: boolean };
const ROWS: { label: { en: string; zh: string }; cells: [Cell, Cell, Cell] }[] = [
  {
    label: { en: "Who designs it", zh: "誰設計" },
    cells: [
      { en: "Me — 20+ years, 500+ websites", zh: "我本人，20 年、500+ 網站", good: true },
      { en: "Whoever is free, through an account manager", zh: "有空的設計師，經業務轉達" },
      { en: "You, after work", zh: "你自己，下班後做" },
    ],
  },
  {
    label: { en: "Price", zh: "價格" },
    cells: [
      { en: "Public, same for every client — sites from $375", zh: "全部公開、每位客戶一樣，網站 $375 起", good: true },
      { en: "Quoted case by case", zh: "每案個別報價" },
      { en: "Cheap tool, expensive time", zh: "工具便宜，時間很貴" },
    ],
  },
  {
    label: { en: "See it before you pay", zh: "付款前先看" },
    cells: [
      { en: "Free preview first", zh: "先看免費預覽", good: true },
      { en: "Deposit first", zh: "先付訂金", bad: true },
      { en: "—", zh: "—", bad: true },
    ],
  },
  {
    label: { en: "Speed", zh: "速度" },
    cells: [
      { en: "Live in about 3 business days", zh: "約 3 個工作天上線", good: true },
      { en: "Weeks of meetings", zh: "開會好幾週" },
      { en: "Whenever you finish", zh: "看你什麼時候做完" },
    ],
  },
  {
    label: { en: "Design eye", zh: "設計眼光" },
    cells: [
      { en: "AI is my tool — every decision is mine", zh: "AI 是我的工具，每個決定都是我做", good: true },
      { en: "Depends who you get", zh: "看你分到誰" },
      { en: "Looks like a template", zh: "一看就是模板", bad: true },
    ],
  },
  {
    label: { en: "Print", zh: "印刷" },
    cells: [
      { en: "Designed and printed for you, one invoice", zh: "設計好直接幫你印，一張單搞定", good: true },
      { en: "Often a separate vendor", zh: "通常另找印刷廠" },
      { en: "Upload, check and order yourself", zh: "自己上傳、自己校對、自己下單" },
    ],
  },
];

const COLS = [
  { en: "Sonykun Design", zh: "Sonykun Design", sub: { en: "Work with me directly", zh: "直接跟我合作" } },
  { en: "Typical agency", zh: "一般設計公司", sub: { en: "Layers of people", zh: "層層轉手" } },
  { en: "Canva / AI builder", zh: "自己用 Canva / AI", sub: { en: "Do it yourself", zh: "自己動手" } },
];

/** Three-way comparison: everyone can cook, but some meals are worth a chef. */
export const CompareSection = () => {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  return (
    <section className="py-24 md:py-32 border-t border-border">
      <div className="container-wide">
        <div className="grid grid-cols-12 gap-8 mb-12 md:mb-16 items-end">
          <div className="col-span-12 lg:col-span-7">
            <span className="eyebrow">{zh ? "三種選擇比一比" : "Compare your options"}</span>
            <h2 className="heading-section">{zh ? "人人都會煮飯，好餐廳還是有人排隊" : "Everyone can cook. Some meals are still worth a chef."}</h2>
          </div>
          <p className="col-span-12 lg:col-span-5 text-base text-foreground/70 leading-[1.7]">
            {zh
              ? "工具人人都有。差別在於誰來判斷什麼好看、什麼能幫你賺錢。"
              : "Everyone has the same tools now. The difference is who decides what looks right and what actually brings you customers."}
          </p>
        </div>

        {/* Desktop table */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-[1.1fr_1.4fr_1.2fr_1.2fr] border-b border-foreground">
            <div />
            {COLS.map((c, i) => (
              <div key={i} className={`px-5 py-5 ${i === 0 ? "bg-foreground text-background" : ""}`}>
                <p className="font-display text-xl tracking-tight">{c[lang]}</p>
                <p className={`text-[11px] uppercase tracking-[0.18em] mt-1 ${i === 0 ? "text-background/60" : "text-muted-foreground"}`}>{c.sub[lang]}</p>
              </div>
            ))}
          </div>
          {ROWS.map((r, ri) => (
            <div key={ri} className="grid grid-cols-[1.1fr_1.4fr_1.2fr_1.2fr] border-b border-border">
              <div className="py-5 pr-4 text-[12px] uppercase tracking-[0.16em] text-muted-foreground">{r.label[lang]}</div>
              {r.cells.map((cell, ci) => (
                <div key={ci} className={`px-5 py-5 text-sm leading-[1.6] flex gap-2.5 items-start ${ci === 0 ? "bg-muted/60 font-medium" : "text-foreground/70"}`}>
                  {cell.good ? <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#5B7189]" strokeWidth={2.4} /> : cell.bad ? <Minus className="w-4 h-4 mt-0.5 shrink-0 text-muted-foreground" /> : <span className="w-4 shrink-0" />}
                  <span>{cell[lang]}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Mobile: one card per row, Sonykun highlighted */}
        <div className="lg:hidden grid sm:grid-cols-2 gap-4">
          {ROWS.map((r, ri) => (
            <div key={ri} className="border border-border">
              <p className="px-4 pt-4 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{r.label[lang]}</p>
              <div className="mx-4 mt-3 bg-foreground text-background px-4 py-3 text-sm flex gap-2 items-start">
                <Check className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={2.4} />
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-background/60 mb-0.5">Sonykun Design</span>
                  {r.cells[0][lang]}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 p-4 text-[13px] text-foreground/65">
                {[1, 2].map((ci) => (
                  <div key={ci}>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-muted-foreground mb-0.5">{COLS[ci][lang]}</span>
                    {r.cells[ci][lang]}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PRINT_PRODUCTS = [
  { id: "business-cards", en: "Business cards", zh: "名片", subEn: "Matte, letterpress, foil", subZh: "霧面、凸版、燙金" },
  { id: "posters", en: "Posters & flyers", zh: "海報與傳單", subEn: "Promotions and events", subZh: "促銷與活動" },
  { id: "brochures", en: "Brochures & menus", zh: "摺頁與菜單", subEn: "Folded, stapled, bound", subZh: "摺頁、騎馬釘、膠裝" },
  { id: "t-shirts", en: "T-shirts", zh: "T 恤", subEn: "Team and merch", subZh: "團隊制服與周邊" },
  { id: "caps", en: "Caps", zh: "帽子", subEn: "Embroidered logo", subZh: "刺繡 Logo" },
  { id: "mugs", en: "Mugs", zh: "馬克杯", subEn: "Gifts and café merch", subZh: "禮品與店家周邊" },
] as const;

/** Design + print, MOO-style product grid with realistic product photos. */
export const PrintSection = () => {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  return (
    <section className="py-24 md:py-32 border-t border-border">
      <div className="container-wide">
        <div className="grid grid-cols-12 gap-8 mb-12 md:mb-16 items-end">
          <div className="col-span-12 lg:col-span-7">
            <span className="eyebrow">{zh ? "設計 + 印刷" : "Design + Print"}</span>
            <h2 className="heading-section">{zh ? "設計好，直接幫你印" : "Designed, then printed for you"}</h2>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <p className="text-base text-foreground/70 leading-[1.7]">
              {zh
                ? "從名片到周邊商品，我設計、親自校對印刷檔、幫你下單。你只付一張單，等收貨就好。"
                : "From business cards to merch: I design it, proof the print files myself and place the order. One invoice, delivered to your door."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
          {PRINT_PRODUCTS.map((p) => (
            <Link key={p.id} to="/quote" className="group block">
              <div className="relative overflow-hidden bg-muted aspect-square">
                <img
                  src={`/images/sonykun-print-${p.id}.webp`}
                  alt={zh ? `${p.zh}設計與印刷` : `${p.en} design and printing`}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <p className="font-display text-lg md:text-xl tracking-tight">{p[lang]}</p>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </div>
              <p className="text-sm text-muted-foreground mt-1">{zh ? p.subZh : p.subEn}</p>
            </Link>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-border flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="text-sm text-muted-foreground max-w-xl">
            {zh ? "印刷費依數量與材質另計，會跟設計一起報價。" : "Printing is quoted with your design, based on quantity and material."}
          </p>
          <Link
            to="/quote"
            className="group inline-flex items-center gap-4 bg-foreground text-background px-6 py-4 text-[12px] uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors self-start"
          >
            {zh ? "詢問設計 + 印刷" : "Ask about design + print"}
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
