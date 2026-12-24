import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { CHANNELS, ChannelIcon } from "@/components/ContactChannels";
import Turnstile from "@/components/Turnstile";
import { useLanguage } from "@/i18n/LanguageContext";

/**
 * Instant reference quote. Prices mirror the public Sonykun price list (Pricing page);
 * update both together. The result is a reference range, the final quote comes from Sony.
 */
type Opt = { id: string; en: string; zh: string; price: number; monthly?: number; noteEn?: string; noteZh?: string };

const WEBSITE: Opt[] = [
  { id: "none", en: "No website", zh: "不需要網站", price: 0 },
  { id: "one", en: "One-page website", zh: "單頁網站", price: 375, noteEn: "Landing page or simple presence", noteZh: "一頁介紹或活動頁" },
  { id: "business", en: "Business website", zh: "商業網站", price: 750, noteEn: "Most small businesses", noteZh: "多數小商家選這個" },
  { id: "premium", en: "Premium website", zh: "進階網站", price: 1250, noteEn: "More custom design and features", noteZh: "更多客製設計與功能" },
  { id: "shop", en: "Online store", zh: "網路商店", price: 1680, noteEn: "20 products included", noteZh: "含 20 件商品上架" },
];
const LOGO: Opt[] = [
  { id: "none", en: "No logo", zh: "不需要 Logo", price: 0 },
  { id: "basic", en: "Basic logo", zh: "Basic Logo", price: 375 },
  { id: "growth", en: "Growth logo", zh: "Growth Logo", price: 650, noteEn: "Logo + visual identity", noteZh: "Logo + 視覺識別" },
  { id: "premium", en: "Premium logo", zh: "Premium Logo", price: 1275, noteEn: "Full brand identity", noteZh: "完整品牌識別" },
];
const PRINT: Opt[] = [
  { id: "card", en: "Business card", zh: "名片", price: 150 },
  { id: "stationery", en: "Stationery set", zh: "文具組", price: 275 },
  { id: "flyer", en: "Flyer / poster", zh: "傳單 / 海報", price: 275 },
  { id: "banner", en: "Banner & signage", zh: "布條與招牌", price: 175 },
  { id: "window", en: "Window graphics", zh: "櫥窗設計", price: 250 },
  { id: "brochure", en: "Brochure (up to 12 pages)", zh: "型錄（最多 12 頁）", price: 1200 },
];
const EXTRAS: Opt[] = [
  { id: "zh-switch", en: "Chinese version (language switch)", zh: "中文版（網站內切換）", price: 175 },
  { id: "zh-seo", en: "Chinese version (separate SEO pages)", zh: "中文版（獨立 SEO 網址）", price: 375 },
  { id: "seo", en: "SEO 3-month package", zh: "SEO 三個月方案", price: 900 },
  { id: "hosting", en: "Managed hosting & small edits", zh: "代管主機與每月小修改", price: 0, monthly: 20 },
];

const money = (n: number) => `$${n.toLocaleString("en-CA")}`;

const Quote = () => {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  const navigate = useNavigate();
  const [website, setWebsite] = useState("business");
  const [logo, setLogo] = useState("none");
  const [prints, setPrints] = useState<string[]>([]);
  const [extras, setExtras] = useState<string[]>([]);
  const [printQty, setPrintQty] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadedAt] = useState(() => String(Date.now()));

  const toggle = (list: string[], set: (v: string[]) => void, id: string) =>
    set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const lines = useMemo(() => {
    const out: { label: string; price: number; monthly?: number }[] = [];
    const w = WEBSITE.find((o) => o.id === website)!;
    const l = LOGO.find((o) => o.id === logo)!;
    if (w.price) out.push({ label: w[lang], price: w.price });
    if (l.price) out.push({ label: l[lang], price: l.price });
    PRINT.filter((o) => prints.includes(o.id)).forEach((o) => out.push({ label: o[lang], price: o.price }));
    EXTRAS.filter((o) => extras.includes(o.id)).forEach((o) => out.push({ label: o[lang], price: o.price, monthly: o.monthly }));
    return out;
  }, [website, logo, prints, extras, lang]);

  const total = lines.reduce((s, l) => s + l.price, 0);
  const monthly = lines.reduce((s, l) => s + (l.monthly ?? 0), 0);
  // Reference range: list price up to +15% for content or features we can't see yet.
  const high = Math.round((total * 1.15) / 25) * 25;

  const summary = [
    ...lines.map((l) => `${l.label}: ${l.price ? money(l.price) : ""}${l.monthly ? ` + ${money(l.monthly)}/mo` : ""}`),
    printQty ? (zh ? "需要印刷（數量另報）" : "Wants printing too (quantity quoted separately)") : "",
    `${zh ? "參考價" : "Reference"}: ${money(total)}–${money(high)} CAD${monthly ? ` + ${money(monthly)}/mo` : ""}`,
  ]
    .filter(Boolean)
    .join("\n");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const data = new FormData(e.currentTarget);
    data.set("quote", summary);
    try {
      const res = await fetch("/api/contact", { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (res.ok) navigate("/thank-you");
      else setError(zh ? "送出失敗，請再試一次，或直接用下方通訊軟體找我。" : "Something went wrong. Try again, or message me below.");
    } catch {
      setError(zh ? "送出失敗，請再試一次，或直接用下方通訊軟體找我。" : "Something went wrong. Try again, or message me below.");
    } finally {
      setSubmitting(false);
    }
  };

  const Radio = ({ opts, value, set }: { opts: Opt[]; value: string; set: (v: string) => void }) => (
    <div className="grid sm:grid-cols-2 gap-2.5">
      {opts.map((o) => {
        const on = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            onClick={() => set(o.id)}
            aria-pressed={on}
            className={`text-left border px-4 py-3.5 transition-colors ${on ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground/50"}`}
          >
            <span className="flex items-baseline justify-between gap-3">
              <span className="font-medium">{o[lang]}</span>
              {o.price > 0 && <span className={`text-sm tabular-nums ${on ? "text-background/70" : "text-muted-foreground"}`}>{money(o.price)}</span>}
            </span>
            {(zh ? o.noteZh : o.noteEn) && <span className={`block text-xs mt-1 ${on ? "text-background/65" : "text-muted-foreground"}`}>{zh ? o.noteZh : o.noteEn}</span>}
          </button>
        );
      })}
    </div>
  );

  const Checks = ({ opts, list, set }: { opts: Opt[]; list: string[]; set: (v: string[]) => void }) => (
    <div className="grid sm:grid-cols-2 gap-2.5">
      {opts.map((o) => {
        const on = list.includes(o.id);
        return (
          <button
            key={o.id}
            type="button"
            onClick={() => toggle(list, set, o.id)}
            aria-pressed={on}
            className={`text-left border px-4 py-3.5 flex items-center gap-3 transition-colors ${on ? "border-foreground" : "border-border hover:border-foreground/50"}`}
          >
            <span className={`w-5 h-5 border flex items-center justify-center shrink-0 ${on ? "bg-foreground border-foreground text-background" : "border-foreground/30"}`}>
              {on && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
            </span>
            <span className="flex-1 font-medium">{o[lang]}</span>
            <span className="text-sm tabular-nums text-muted-foreground">{o.monthly ? `${money(o.monthly)}${zh ? "/月" : "/mo"}` : money(o.price)}</span>
          </button>
        );
      })}
    </div>
  );

  const Step = ({ n, title, children }: { n: number; title: string; children: React.ReactNode }) => (
    <div className="py-10 border-t border-border">
      <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-2">{String(n).padStart(2, "0")}</p>
      <h2 className="font-display text-2xl md:text-3xl tracking-tight mb-6">{title}</h2>
      {children}
    </div>
  );

  const input = "w-full bg-transparent border-0 border-b border-border focus:border-foreground outline-none px-0 py-3 text-base";

  return (
    <>
      <Header />
      <main className="pt-28 md:pt-36">
        <div className="container-wide">
          <span className="eyebrow">{zh ? "即時報價" : "Instant quote"}</span>
          <h1 className="heading-section max-w-3xl">{zh ? "選一選，馬上看到參考價" : "Pick what you need. See your price now."}</h1>
          <p className="mt-5 text-base text-foreground/70 max-w-2xl leading-[1.7]">
            {zh
              ? "價格跟價目表一樣，每位客戶都相同。這是參考價範圍，看過你的內容後我會給你正式報價。"
              : "Same public prices for every client. This is a reference range — I'll confirm the final quote once I've seen your content."}
          </p>

          <div className="grid grid-cols-12 gap-8 lg:gap-16 mt-10">
            <div className="col-span-12 lg:col-span-8">
              <Step n={1} title={zh ? "需要網站嗎？" : "Do you need a website?"}>
                <Radio opts={WEBSITE} value={website} set={setWebsite} />
              </Step>
              <Step n={2} title={zh ? "需要 Logo 或品牌設計嗎？" : "Logo or brand identity?"}>
                <Radio opts={LOGO} value={logo} set={setLogo} />
              </Step>
              <Step n={3} title={zh ? "需要印刷品設計嗎？（可複選）" : "Any print design? (pick any)"}>
                <Checks opts={PRINT} list={prints} set={setPrints} />
                <label className="mt-4 flex items-center gap-3 text-sm cursor-pointer">
                  <input type="checkbox" checked={printQty} onChange={(e) => setPrintQty(e.target.checked)} className="w-4 h-4 accent-foreground" />
                  {zh ? "設計好也幫我印（印刷費依數量另報）" : "Print it for me too (printing quoted by quantity)"}
                </label>
              </Step>
              <Step n={4} title={zh ? "其他加購（可複選）" : "Extras (pick any)"}>
                <Checks opts={EXTRAS} list={extras} set={setExtras} />
              </Step>
            </div>

            {/* Live total + lead capture */}
            <aside className="col-span-12 lg:col-span-4">
              <div className="lg:sticky lg:top-28 border border-foreground p-6">
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{zh ? "你的參考價" : "Your reference price"}</p>
                <p className="font-display text-4xl md:text-5xl tracking-tight mt-2 tabular-nums">
                  {total ? `${money(total)}–${money(high)}` : "$0"}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  CAD{monthly ? ` · + ${money(monthly)}${zh ? "/月" : "/mo"}` : ""}
                  {printQty ? (zh ? " · 印刷另計" : " · printing extra") : ""}
                </p>
                <ul className="mt-5 space-y-1.5 text-sm border-t border-border pt-4">
                  {lines.length ? (
                    lines.map((l, i) => (
                      <li key={i} className="flex justify-between gap-3">
                        <span className="text-foreground/75">{l.label}</span>
                        <span className="tabular-nums">{l.monthly ? `${money(l.monthly)}${zh ? "/月" : "/mo"}` : money(l.price)}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-muted-foreground">{zh ? "還沒選任何項目" : "Nothing selected yet"}</li>
                  )}
                </ul>

                <form onSubmit={submit} className="mt-6 border-t border-border pt-5 space-y-1">
                  <p className="text-sm font-medium mb-1">{zh ? "把報價傳給我，我親自回覆" : "Send me this quote — I'll reply personally"}</p>
                  <input type="hidden" name="_t" value={loadedAt} />
                  <input type="hidden" name="source" value="sonykundesign.com instant quote" />
                  <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                  <input name="name" required placeholder={zh ? "你的名字" : "Your name"} className={input} />
                  <input name="email" type="email" required placeholder="Email" className={input} />
                  <input name="phone" placeholder={zh ? "電話（選填）" : "Phone (optional)"} className={input} />
                  <input name="business" placeholder={zh ? "公司 / 行業（選填）" : "Business / industry (optional)"} className={input} />
                  <Turnstile error={error} />
                  {error && <p className="text-sm text-destructive pt-2">{error}</p>}
                  <button
                    type="submit"
                    disabled={submitting || !lines.length}
                    className="mt-4 w-full inline-flex items-center justify-between gap-4 bg-foreground text-background px-5 py-4 text-[12px] uppercase tracking-[0.2em] disabled:opacity-40"
                  >
                    {submitting ? (zh ? "送出中…" : "Sending…") : zh ? "傳送報價給 Sony" : "Send to Sony"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-xs text-muted-foreground mb-3">{zh ? "或直接傳訊息問我：" : "Or just message me:"}</p>
                  <div className="flex gap-2">
                    {CHANNELS.map((c) => (
                      <a key={c.id} href={c.href} target="_blank" rel="noopener noreferrer" aria-label={c.name} className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: c.color }}>
                        <ChannelIcon id={c.id} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
        <div className="h-24" />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default Quote;
