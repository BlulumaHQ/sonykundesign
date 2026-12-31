// Route titles/descriptions shared by SiteHead (runtime) and the build-time
// pre-render (scripts/prerenderPlugin.ts). Keep free of "@/..." imports.
import { INSIGHTS_META, insights } from "../data/insights";

export const SITE = "https://sonykundesign.com";

type Meta = { title: string; description: string };

/** Titles for routes whose pages don't set their own meta (home/services/pricing use pageMeta). */
export const ROUTE_META: Record<string, { en: Meta; zh: Meta }> = {
  "/portfolio": {
    en: {
      title: "Portfolio: Websites, Logos, Print & Apps | Sonykun Design",
      description: "Websites, logos and branding, print, video and apps designed by Sony Lin of Sonykun Design in Vancouver, BC.",
    },
    zh: {
      title: "作品集：網站、Logo、印刷與 App｜Sonykun Design 溫哥華",
      description: "溫哥華設計師 Sony Lin 的作品：網站、Logo 與品牌、印刷品、影片和 App。",
    },
  },
  "/portfolio/websites": {
    en: {
      title: "Website Design Portfolio | Sonykun Design Vancouver",
      description: "Browse small business websites designed and built by Sonykun Design in Vancouver, BC.",
    },
    zh: {
      title: "網站設計作品集｜Sonykun Design 溫哥華",
      description: "瀏覽 Sonykun Design 在溫哥華為中小企業設計並建置的網站作品。",
    },
  },
  "/portfolio/branding": {
    en: {
      title: "Logo & Branding Portfolio | Sonykun Design Vancouver",
      description: "Logos and brand identities for clinics, restaurants, builders and real estate companies, designed by Sonykun Design in Vancouver.",
    },
    zh: {
      title: "Logo 與品牌設計作品｜Sonykun Design 溫哥華",
      description: "Sonykun Design 為診所、餐飲、營建和地產公司設計的 Logo 與品牌識別。",
    },
  },
  "/portfolio/print": {
    en: {
      title: "Print Design Portfolio: Brochures, Posters, Cards | Sonykun Design",
      description: "Brochures, posters and business cards designed by Sonykun Design in Vancouver, in English and Chinese.",
    },
    zh: {
      title: "印刷設計作品：型錄、海報、名片｜Sonykun Design",
      description: "Sonykun Design 在溫哥華設計的型錄、海報與名片，中英文都做。",
    },
  },
  "/portfolio/video": {
    en: {
      title: "Website Video Portfolio | Sonykun Design Vancouver",
      description: "Short vertical videos that show small business websites in motion, made by Sonykun Design in Vancouver.",
    },
    zh: {
      title: "網站短影片作品｜Sonykun Design 溫哥華",
      description: "Sonykun Design 把小商家網站做成直式短影片。",
    },
  },
  "/portfolio/apps": {
    en: {
      title: "App Design Portfolio | Sonykun Design Vancouver",
      description: "Apps designed and built by Sony Lin, from the icon to every screen: homework, dinner planning, travel and more.",
    },
    zh: {
      title: "App 設計作品｜Sonykun Design 溫哥華",
      description: "Sony Lin 自己設計和開發的 App：功課、晚餐規劃、旅行等。",
    },
  },
  "/insights": INSIGHTS_META,
  ...Object.fromEntries(
    insights.map((a) => [`/insights/${a.slug}`, { en: { title: a.en.seoTitle, description: a.en.description }, zh: { title: a.zh.seoTitle, description: a.zh.description } }]),
  ),
  "/quote": {
    en: {
      title: "Instant Website & Logo Quote | Sonykun Design Vancouver",
      description: "Pick your website, logo and print design and see a reference price right away. Public prices, same for every client, from $375 CAD.",
    },
    zh: {
      title: "即時報價｜網站、Logo 與印刷設計｜Sonykun Design",
      description: "選擇網站、Logo 與印刷設計，馬上看到參考價。價格公開、每位客戶都一樣，$375 加幣起。",
    },
  },
  "/contact": {
    en: {
      title: "Contact Sonykun Design | Vancouver Web Designer",
      description: "Tell us about your business and get a free website preview before you pay. Call (604) 262-1168 or send a message.",
    },
    zh: {
      title: "聯絡我們｜Sonykun Design 溫哥華網站設計",
      description: "告訴我們你的事業，付款前先取得免費網站預覽。歡迎來電 (604) 262-1168 或留言給我們。",
    },
  },
  "/case-study": {
    en: {
      title: "Case Studies | Sonykun Design",
      description: "How Sonykun Design rebuilt websites and brands for Vancouver small businesses: the problem, the approach and the result.",
    },
    zh: {
      title: "網站與品牌設計案例｜Sonykun Design",
      description: "Sonykun Design 如何為溫哥華中小企業重新打造網站與品牌：問題、做法與成果。",
    },
  },
  "/privacy": {
    en: { title: "Privacy Policy | Sonykun Design", description: "How Sonykun Design collects and uses personal information." },
    zh: { title: "隱私權政策｜Sonykun Design", description: "Sonykun Design 如何蒐集與使用個人資料。" },
  },
  "/terms": {
    en: { title: "Terms of Service | Sonykun Design", description: "Terms for Sonykun Design website, logo and hosting services." },
    zh: { title: "服務條款｜Sonykun Design", description: "Sonykun Design 網站、Logo 與主機服務的條款。" },
  },
  "/thank-you": {
    en: { title: "Thank You | Sonykun Design", description: "We received your message." },
    zh: { title: "謝謝你｜Sonykun Design", description: "我們已收到你的訊息。" },
  },
  "/craigslist": {
    en: {
      title: "Small Business Websites from $375 | Sonykun Design",
      description: "Website and logo design for Vancouver small businesses. See a live preview before you pay.",
    },
    zh: {
      title: "中小企業網站 $375 起｜Sonykun Design",
      description: "為溫哥華中小企業提供網站與 Logo 設計，付款前先看即時預覽。",
    },
  },
};

/** Pages that should stay out of search results. */
export const NOINDEX = new Set(["/thank-you", "/craigslist"]);

/**
 * 行業網站指南 (/zh/website-guide, Chinese only). false = preview: noindex, not in the sitemap.
 * Set to true once Sony approves; that one switch makes the pages indexable and adds them to the sitemap.
 */
export const GUIDE_LIVE = true;
/** Chinese-only content: no English alternate, canonical stays on the Chinese URL. */
export const isChineseOnly = (p: string) => p === "/website-guide" || p.startsWith("/website-guide/");
export const isNoindex = (p: string) => NOINDEX.has(p) || (!GUIDE_LIVE && isChineseOnly(p));
