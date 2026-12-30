// Work that isn't a website: brand identities, print, video and apps.
// Websites come from the CMS feed (src/lib/portfolioFeed.ts). Keep free of "@/..." imports (used at build time).
export type Txt = { en: string; zh: string };
export type WorkTypeId = "websites" | "branding" | "print" | "video" | "apps";

export const WORK_TYPES: { id: WorkTypeId; label: Txt; title: Txt; intro: Txt }[] = [
  {
    id: "websites",
    label: { en: "Websites", zh: "網站" },
    title: { en: "Websites.", zh: "網站。" },
    intro: {
      en: "Browse my website work by industry. Scroll the full homepage inside each preview window.",
      zh: "依產業瀏覽我做的網站。每張卡片都可以在預覽窗內捲動完整首頁。",
    },
  },
  {
    id: "branding",
    label: { en: "Logo & Branding", zh: "Logo 與品牌" },
    title: { en: "Logo & Branding.", zh: "Logo 與品牌。" },
    intro: {
      en: "A logo has to work on a sign, a card and a tote bag. Here is how mine hold up. Signs and merchandise are shown as mockups.",
      zh: "Logo 要放在招牌、名片、提袋上都好看才算數。招牌和周邊以示意圖呈現。",
    },
  },
  {
    id: "print",
    label: { en: "Print", zh: "印刷品" },
    title: { en: "Print.", zh: "印刷品。" },
    intro: {
      en: "Brochures, posters and business cards, shown whole. Click any piece to see it larger.",
      zh: "型錄、海報、名片，整張完整呈現。點一下可以放大看。",
    },
  },
  {
    id: "video",
    label: { en: "Video", zh: "影片" },
    title: { en: "Video.", zh: "影片。" },
    intro: {
      en: "Short vertical videos that show a website in motion, ready for Reels and Shorts.",
      zh: "把網站拍成直式短影片，可以直接放 Reels 和 Shorts。",
    },
  },
  {
    id: "apps",
    label: { en: "Apps", zh: "App" },
    title: { en: "Apps.", zh: "App。" },
    intro: {
      en: "Apps I design and build myself, from the icon to every screen.",
      zh: "我自己設計、自己開發的 App，從圖示到每一個畫面。",
    },
  },
];

export const workType = (id?: string) => WORK_TYPES.find((t) => t.id === id) ?? null;

const img = (name: string) => `/images/work/${name}.webp`;

export interface BrandWork { slug: string; name: string; what: Txt; line: Txt; images: string[]; wide?: boolean; tag?: Txt }
export const BRANDS: BrandWork[] = [
  {
    slug: "accuqi", name: "AccuQi Wellness",
    what: { en: "Logo · Signage · Brand guide", zh: "Logo・招牌・品牌手冊" },
    line: { en: "A Q that turns into an open hand.", zh: "字母 Q 的尾巴，是一隻張開的手。" },
    images: [1, 2, 3].map((n) => img(`accuqi-branding-${n}`)),
  },
  {
    slug: "gbao", name: "GBAO Glorious Bao",
    what: { en: "Logo · Lettering", zh: "Logo・字體設計" },
    line: { en: "The character 包 drawn as a square seal, so it reads at any size.", zh: "把「包」字畫成一枚方印，放多小都認得出來。" },
    images: [1, 2, 3].map((n) => img(`gbao-branding-${n}`)),
  },
  {
    slug: "btn", name: "BTN Real Estate Services",
    what: { en: "Logo · Brand identity", zh: "Logo・品牌識別" },
    line: { en: "Three bands lock into one triangle.", zh: "三條線扣成一個三角形。" },
    images: [1, 2, 3].map((n) => img(`btn-branding-${n}`)),
  },
  {
    slug: "friendly-dental", name: "Friendly Dental Centre",
    what: { en: "Brand identity", zh: "品牌識別" },
    line: { en: "The brushed 友 means friend, and it leads everywhere.", zh: "一個毛筆寫的「友」字，走到哪都是主角。" },
    images: [1, 2, 3].map((n) => img(`friendly-dental-branding-${n}`)),
  },
  {
    slug: "kchen", name: "K. Chen Construction",
    what: { en: "Logo · Brand identity", zh: "Logo・品牌識別" },
    line: { en: "The K is cut open to hold 權, from the firm's Chinese name.", zh: "K 字切開一塊，裡面放公司中文名的「權」。" },
    images: [1, 2, 3].map((n) => img(`kchen-branding-${n}`)),
  },
  {
    slug: "elegant-golden", name: "Elegant Golden",
    what: { en: "Logo directions", zh: "Logo 提案方向" },
    line: { en: "One mark, two typefaces: script or serif.", zh: "同一個圖案，配兩種字體比較。" },
    tag: { en: "Concept", zh: "概念設計" },
    images: [1, 2].map((n) => img(`elegant-golden-logo-${n}`)), wide: true,
  },
];

export interface PrintWork { slug: string; name: string; what: Txt; images: { src: string; w: number; h: number }[] }
export const PRINTS: PrintWork[] = [
  {
    slug: "gae-homes", name: "G.A.E Homes", what: { en: "Real estate brochure", zh: "建案型錄" },
    images: [{ src: img("gae-homes-brochure-1"), w: 1800, h: 695 }, { src: img("gae-homes-brochure-2"), w: 1400, h: 541 }, { src: img("gae-homes-brochure-3"), w: 1400, h: 541 }],
  },
  {
    slug: "vancouver-wine-school", name: "Vancouver Wine School", what: { en: "Bilingual poster", zh: "雙語海報" },
    images: [{ src: img("vancouver-wine-school-poster"), w: 1100, h: 2299 }],
  },
  {
    slug: "carrie-travel", name: "Carrie Travel", what: { en: "Business card", zh: "名片" },
    images: [{ src: img("carrie-travel-business-card"), w: 1500, h: 1042 }],
  },
  {
    slug: "pacificwest-dental", name: "Pacificwest Dental Group", what: { en: "Business card", zh: "名片" },
    images: [{ src: img("pacificwest-dental-business-card"), w: 1200, h: 686 }],
  },
];

export interface VideoWork { slug: string; name: string; what: Txt; src: string; poster: string }
export const VIDEOS: VideoWork[] = [
  ["la-petite-elli", "la petite elli", { en: "Coffee brand website", zh: "咖啡品牌網站" }],
  ["oceanicflo", "Oceanicflo", { en: "Construction website", zh: "營建公司網站" }],
  ["yui", "YUI", { en: "Cake shop website", zh: "蛋糕店網站" }],
].map(([slug, name, what]) => ({
  slug: slug as string, name: name as string, what: what as Txt,
  src: `/video/${slug}-website.mp4`, poster: img(`${slug}-video`),
}));

export interface AppWork { slug: string; name: string; line: Txt; screens: string[]; bg: string; dark?: boolean }
const screens = (slug: string, n: number) => Array.from({ length: n }, (_, i) => img(`${slug}-app-${i + 1}`));
export const APPS: AppWork[] = [
  { slug: "hootstep", name: "Hootstep", line: { en: "Homework first. Then screen time unlocks.", zh: "功課先做完，螢幕時間才解鎖。" }, screens: screens("hootstep", 3), bg: "#F4B24A" },
  { slug: "plumpot", name: "Plumpot", line: { en: "Tells you what's for dinner and when to start cooking.", zh: "告訴你今晚煮什麼、幾點開始煮。" }, screens: screens("plumpot", 3), bg: "#5B2A56", dark: true },
  { slug: "wayline", name: "Wayline", line: { en: "The whole trip on one page: days, costs, who owes whom.", zh: "行程、花費、誰欠誰，整趟旅行放在一起。" }, screens: screens("wayline", 2), bg: "#BFD3CD" },
  { slug: "offlo", name: "Offlo", line: { en: "Say it or snap it. It becomes one card with one OK button.", zh: "說一聲或拍一張，就變成一張卡，按 OK 就好。" }, screens: screens("offlo", 2), bg: "#C8F24B" },
  { slug: "bowlwise", name: "BowlWise 碗算", line: { en: "A food tracker that knows congee, dim sum and home cooking.", zh: "認得粥、點心和家常菜的飲食紀錄。" }, screens: screens("bowlwise", 2), bg: "#1F4E8C", dark: true },
];
export const appIcon = (slug: string) => img(`${slug}-icon`);

export const TYPE_COUNTS: Record<Exclude<WorkTypeId, "websites">, number> = {
  branding: BRANDS.length, print: PRINTS.length, video: VIDEOS.length, apps: APPS.length,
};
