import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { isWebsiteUrl } from "@/lib/websiteUrl";
import Turnstile from "./Turnstile";

type T = { en: string; zh: string };

const ROWS: { label: T; ai: T; me: T }[] = [
  {
    label: { en: "Brand", zh: "品牌" },
    ai: { en: "A template look that could belong to anyone.", zh: "套一個誰都能用的模板樣子。" },
    me: { en: "Built around your brand, so customers remember you.", zh: "從你的品牌出發，讓客人記得你。" },
  },
  {
    label: { en: "Strategy", zh: "策略" },
    ai: { en: "Generic copy that says what everyone says.", zh: "大家都在寫的那幾句文案。" },
    me: { en: "I ask who your customers are and what makes them call, then plan every page around that.", zh: "我先問你的客人是誰、他們為什麼會打電話來，再規劃每一頁。" },
  },
  {
    label: { en: "Conversion", zh: "轉換" },
    ai: { en: "Looks fine. Nobody clicks.", zh: "看起來還行，但沒人按。" },
    me: { en: "Clear next steps, booking and forms that bring in real inquiries.", zh: "清楚的下一步、預約和表單，帶來真正的詢問。" },
  },
  {
    label: { en: "SEO", zh: "SEO" },
    ai: { en: "Missing titles, descriptions and speed work.", zh: "標題、描述、速度常常沒做。" },
    me: { en: "Set up so Google and AI search can find you.", zh: "設定好，讓 Google 和 AI 搜尋找得到你。" },
  },
  {
    label: { en: "Security", zh: "資安" },
    ai: { en: "Forms with no spam filter, keys left in the code.", zh: "表單沒擋垃圾訊息，金鑰直接寫在程式裡。" },
    me: { en: "Spam-filtered forms, secure hosting, nothing exposed.", zh: "表單有防垃圾、主機安全，沒有東西外洩。" },
  },
  {
    label: { en: "After launch", zh: "上線之後" },
    ai: { en: "Nobody to call when something breaks.", zh: "出問題時找不到人。" },
    me: { en: "You message me directly. Same person, every time.", zh: "直接傳訊息給我，每次都是同一個人。" },
  },
];

/** "Why am I different?" — AI-era positioning + free website check lead form. */
const WhyDifferent = () => {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  const navigate = useNavigate();
  const [formLoadedAt] = useState(() => String(Date.now()));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const site = form.elements.namedItem("website_url") as HTMLInputElement;
    if (!isWebsiteUrl(site.value)) {
      site.setCustomValidity(zh ? "請填網站網址，例如 yourbusiness.com" : "Please enter a website address, like yourbusiness.com");
      site.reportValidity();
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      form.reset();
      navigate("/thank-you");
    } catch {
      setError(zh ? "送出失敗，請再試一次。" : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const field =
    "w-full bg-transparent border-0 border-b border-background/30 focus:border-background rounded-none px-0 py-3 text-base text-background placeholder:text-background/65 outline-none transition-colors";

  return (
    <section id="why-different" className="py-24 md:py-32 border-t border-border">
      <div className="container-wide">
        <div className="grid grid-cols-12 gap-8 mb-12 md:mb-16 items-end">
          <div className="col-span-12 lg:col-span-7">
            <span className="eyebrow">{zh ? "AI 時代的設計師" : "A designer in the AI era"}</span>
            <h2 className="heading-section">{zh ? "我為什麼不一樣？" : "Why am I different?"}</h2>
          </div>
          <p className="col-span-12 lg:col-span-5 text-base md:text-lg text-foreground/70 leading-[1.7]">
            {zh
              ? "現在 AI 三十秒就能生出一個網站，人人都會下指令。我也用 AI，它讓我做得更快；但每個設計決定都是我做的。你付錢買的，是背後二十年的判斷力。"
              : "AI can make a website in 30 seconds now, and anyone can type a prompt. I use AI too. It makes me faster, but every design decision is still mine. What you pay for is 20 years of judgment."}
          </p>
        </div>

        {/* Desktop: three columns */}
        <div className="hidden md:block">
          <div className="grid grid-cols-[0.8fr_1.2fr_1.5fr] border-b border-foreground">
            <div />
            <div className="px-5 py-4 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {zh ? "三十秒的 AI 網站" : "A 30-second AI site"}
            </div>
            <div className="px-5 py-4 bg-foreground text-background text-[11px] uppercase tracking-[0.18em]">
              {zh ? "找我做" : "Working with me"}
            </div>
          </div>
          {ROWS.map((r, i) => (
            <div key={i} className="grid grid-cols-[0.8fr_1.2fr_1.5fr] border-b border-border">
              <div className="py-5 pr-4 font-display text-xl tracking-tight">{r.label[lang]}</div>
              <div className="px-5 py-5 text-sm leading-[1.6] text-foreground/70 flex gap-2.5 items-start">
                <Minus className="w-4 h-4 mt-0.5 shrink-0 text-muted-foreground" />
                <span>{r.ai[lang]}</span>
              </div>
              <div className="px-5 py-5 text-sm md:text-base leading-[1.6] bg-muted/60 font-medium flex gap-2.5 items-start">
                <Check className="w-4 h-4 mt-1 shrink-0 text-[#5B7189]" strokeWidth={2.4} />
                <span>{r.me[lang]}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: one card per row */}
        <div className="md:hidden grid gap-4">
          {ROWS.map((r, i) => (
            <div key={i} className="border border-border p-4">
              <p className="font-display text-xl tracking-tight mb-3">{r.label[lang]}</p>
              <p className="text-[14px] text-foreground/70 flex gap-2 items-start mb-3">
                <Minus className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{r.ai[lang]}</span>
              </p>
              <p className="bg-foreground text-background px-3 py-3 text-[15px] flex gap-2 items-start">
                <Check className="w-4 h-4 mt-1 shrink-0" strokeWidth={2.4} />
                <span>{r.me[lang]}</span>
              </p>
            </div>
          ))}
        </div>

        {/* Lead magnet: free website check */}
        <div id="free-website-check" className="scroll-mt-28 mt-16 md:mt-20 bg-foreground text-background p-8 md:p-14 grid grid-cols-12 gap-8 md:gap-12">
          <div className="col-span-12 lg:col-span-5">
            <span className="eyebrow !text-background/65">{zh ? "免費網站健檢" : "Free website check"}</span>
            <h3 className="!text-background font-display text-[32px] md:text-[48px] leading-[1.05] tracking-[-0.02em] mb-5">
              {zh ? <>把網址給我，<br />我親自看。</> : "Send me your link. I'll look at it myself."}
            </h3>
            <p className="text-background/70 leading-[1.7]">
              {zh
                ? "已經有網站了？我會親自看過，3 個工作天內回覆你：我會先改的 3 件事。免費，不用先買任何東西。"
                : "Already have a website? I'll review it personally and reply within 3 business days with the 3 things I'd fix first. Free, no strings attached."}
            </p>
          </div>
          <form onSubmit={onSubmit} className="col-span-12 lg:col-span-7 grid gap-5 self-end">
            <input type="hidden" name="source" value="Free website check (homepage)" />
            <input type="hidden" name="project_type" value="Free website check" />
            <input type="hidden" name="_t" value={formLoadedAt} />
            <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
              <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>
            <label className="block">
              <span className="sr-only">{zh ? "你的網站網址" : "Your website URL"}</span>
              <input name="website_url" type="text" inputMode="url" autoCapitalize="none" required onInput={(e) => e.currentTarget.setCustomValidity("")} placeholder={zh ? "你的網站網址" : "Your website URL"} className={field} />
            </label>
            <div className="grid sm:grid-cols-2 gap-5">
              <label className="block">
                <span className="sr-only">{zh ? "名字" : "Name"}</span>
                <input name="name" type="text" required placeholder={zh ? "名字" : "Name"} className={field} />
              </label>
              <label className="block">
                <span className="sr-only">Email</span>
                <input name="email" type="email" required placeholder="Email" className={field} />
              </label>
            </div>
            <Turnstile error={error} />
            {error && <p className="text-sm text-red-300">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="group mt-2 inline-flex items-center justify-between gap-6 bg-background text-foreground px-7 py-5 text-[12px] uppercase tracking-[0.22em] hover:bg-background/90 disabled:opacity-60 sm:justify-self-start"
            >
              {submitting ? (zh ? "送出中…" : "Sending…") : zh ? "幫我看網站" : "Check my website"}
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default WhyDifferent;
