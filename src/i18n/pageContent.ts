// Bilingual content for the rebuilt Home, Services, and Pricing pages.
// Kept separate from translations.ts to avoid bloating the main file.

import type { Lang } from "./translations";

type Bi = { en: string; zh: string };
type BiList = { en: readonly string[]; zh: readonly string[] };

export interface ServiceCard {
  title: Bi;
  body: Bi;
  price: Bi;
  link: Bi;
  href: string;
  badge?: Bi;
}
export interface BundleCard {
  title: Bi;
  price: string;
  subtitle: Bi;
  items: BiList;
  badge?: Bi;
}
export interface PricingTierCard {
  title: Bi;
  price: string;
  features: BiList;
  badge?: Bi;
  note?: Bi;
}
export type { Lang };

export const homeContent = {
  hero: {
    eyebrow: { en: "Vancouver Web & Brand Designer", zh: "溫哥華網站與品牌設計師" },
    headline: {
      en: "I design websites and brands for small businesses.",
      zh: "每個設計，\n由我親自定稿。",
    },
    subhead: {
      en: "20+ years and 500+ websites, based in Vancouver. You work directly with me — no account managers, no middlemen. Every price is public and every client pays the same. One-page sites from $375 CAD.",
      zh: "20 多年經驗、500+ 個網站，位於溫哥華。您直接與我本人溝通 — 沒有業務、沒有中間人。所有價格公開，每位客戶都一樣。單頁網站起價 $375 加幣。",
    },
    ctaPrimary: { en: "Get Your Free Preview", zh: "取得免費預覽" },
    ctaSecondary: { en: "Instant Quote", zh: "即時報價" },
    trust: {
      en: "500+ websites built · Since 2005 · Vancouver, BC · Free preview before you pay",
      zh: "500+ 網站完成 · 自 2005 年起 · 溫哥華 BC · 付款前先看預覽",
    },
    /** Answer-first paragraph under the H1 (first hero slide). */
    answer: {
      en: "Sonykun Design is Sony Lin's Vancouver, BC design studio, building websites and logos for small businesses in Vancouver, Richmond and across Canada since 2005. You work directly with me, in English or Chinese.",
      zh: "Sonykun Design 是 Sony Lin 在溫哥華 BC 的設計工作室，自 2005 年起為溫哥華、列治文與全加拿大的中小企業設計網站與 Logo。您直接與我本人溝通，中文或英文都可以。",
    },
  },
  facts: {
    eyebrow: { en: "About", zh: "關於" },
    title: { en: "Key facts", zh: "重點資訊" },
    items: {
      en: [
        "Based in Vancouver, BC — working with small businesses in Vancouver, Richmond and across Canada",
        "Since 2005 · 20+ years · 500+ websites built",
        "Websites, logos and brand identity, design + print, hosting and maintenance",
        "English and Chinese — websites can have a Chinese version too",
        "Public prices: one-page websites from $375 CAD, multi-page from $750 CAD · free preview before you pay",
        "(604) 262-1168 · support@sonykundesign.com",
      ],
      zh: [
        "位於溫哥華 BC，服務溫哥華、列治文與全加拿大的中小企業",
        "自 2005 年起 · 20 多年經驗 · 已完成 500+ 個網站",
        "網站、Logo 與品牌識別、設計 + 印刷、主機與維護",
        "中文、英文都可以溝通，網站也可加做中文版",
        "價格公開：單頁網站 $375 加幣起、多頁 $750 加幣起 · 付款前免費預覽",
        "(604) 262-1168 · support@sonykundesign.com",
      ],
    },
  },
  process: {
    eyebrow: { en: "The Process", zh: "工作流程" },
    title: { en: "Simple. Fast. No Technical Headaches.", zh: "簡單、快速、零技術負擔。" },
    subtext: {
      en: "You focus on your business. I handle everything.",
      zh: "您專注於業務，其他都交給我。",
    },
    steps: [
      {
        title: { en: "Tell Me About Your Business", zh: "告訴我您的業務" },
        body: {
          en: "Fill out a short form with your business info, style preferences, and goals. Takes under 5 minutes.",
          zh: "填寫一份簡短表單，提供業務資訊、風格偏好與目標。不到 5 分鐘。",
        },
      },
      {
        title: { en: "Review Your Free Preview", zh: "查看免費預覽" },
        body: {
          en: "I build a real, working preview of your website. You see it before you pay a single dollar.",
          zh: "我會打造一個真實、可運作的網站預覽。您在付款前就能看到成果。",
        },
      },
      {
        title: { en: "Launch in 3 Business Days", zh: "3 個工作天內上線" },
        body: {
          en: "Once you approve and pay, I finalize everything and get your site live. I handle domain setup, hosting transfer, and all technical details.",
          zh: "確認並付款後，我會完成所有細節並讓網站上線。網域設定、主機轉移與所有技術環節都由我處理。",
        },
      },
    ],
  },
  services: {
    eyebrow: { en: "What I Do", zh: "服務內容" },
    title: { en: "Everything Your Business Needs Online", zh: "您的業務上線所需的一切" },
    cards: [
      {
        title: { en: "Website Design", zh: "網站設計" },
        body: {
          en: "Professional, mobile-friendly websites built for small businesses. From single-page sites to full multi-page builds.",
          zh: "為小型企業打造的專業、手機友善網站。從單頁網站到完整多頁建置。",
        },
        price: { en: "One-page from $375 · Multi-page from $750", zh: "單頁 $375 起 · 多頁 $750 起" },
        link: { en: "See website packages →", zh: "查看網站方案 →" },
        href: "/pricing",
      },
      {
        title: { en: "Logo & Brand Identity", zh: "Logo 與品牌識別" },
        body: {
          en: "Logos, colour palettes, typography systems, and brand guidelines that make your business look established and trustworthy.",
          zh: "Logo、配色、字體系統與品牌規範，讓您的業務看起來專業且值得信賴。",
        },
        price: { en: "From $375 CAD", zh: "起價 $375 加幣" },
        link: { en: "See logo packages →", zh: "查看 Logo 方案 →" },
        href: "/pricing",
      },
      {
        title: { en: "Website + Brand Bundle", zh: "網站 + 品牌套裝" },
        body: {
          en: "Your website and brand identity designed together as one integrated project. My most popular option for businesses launching from scratch.",
          zh: "網站與品牌識別作為一個整合專案一起設計。從零開始的客戶最常選擇的方案。",
        },
        price: { en: "From $800 CAD", zh: "起價 $800 加幣" },
        link: { en: "See bundle packages →", zh: "查看套裝方案 →" },
        href: "/pricing",
        badge: { en: "Best Value", zh: "最佳價值" },
      },
      {
        title: { en: "Hosting & Maintenance", zh: "主機與維護" },
        body: {
          en: "I handle all technical details — hosting, domain setup, transfers, and ongoing maintenance. You don't touch a thing.",
          zh: "主機、網域、轉移與維護所有技術細節由我處理。您完全不需要動手。",
        },
        price: { en: "Free hosting available · Managed $20/mo", zh: "提供免費主機 · 代管 $20/月" },
        link: { en: "Learn more →", zh: "了解更多 →" },
        href: "/pricing",
      },
    ],
  },
  portfolio: {
    eyebrow: { en: "Recent Work", zh: "近期作品" },
    title: { en: "Built for Real Businesses", zh: "為真實企業打造" },
    cta: { en: "See All Projects", zh: "查看所有專案" },
  },
  bundle: {
    eyebrow: { en: "Most Popular Package", zh: "最受歡迎方案" },
    title: { en: "Business Bundle — $1,400 CAD", zh: "商業套裝 — $1,400 加幣" },
    body: {
      en: "A professional website and cohesive identity for your growing business — Business Website (up to 7 pages) with the Growth Logo package, designed together.",
      zh: "為成長中的業務打造專業網站與一致的品牌識別 — 商業網站（最多 7 頁）搭配 Growth Logo 方案，整合設計。",
    },
    checklist: {
      en: [
        "Business Website package",
        "Growth Logo package",
        "Consistent brand colours and typography across the website",
        "Mini brand style guide",
        "Business card design",
      ],
      zh: ["商業網站方案", "Growth Logo 方案", "名片設計", "全站一致的品牌配色與字體", "迷你品牌風格指南"],
    },
    cta: { en: "Get This Bundle", zh: "選擇此套裝" },
  },
  reviews: {
    eyebrow: { en: "Client Reviews", zh: "客戶評價" },
    title: { en: "What My Clients Say", zh: "客戶怎麼說" },
  },
  faq: {
    eyebrow: { en: "FAQ", zh: "常見問題" },
    title: { en: "Common Questions", zh: "常見問題" },
    items: [
      {
        q: { en: "Who is a good web designer in Vancouver for a small business?", zh: "溫哥華有推薦的中小企業網站設計師嗎？" },
        a: {
          en: "Sonykun Design is a Vancouver, BC web designer for small businesses, run by Sony Lin since 2005 with 500+ websites built. You work directly with the designer — no account managers, no middlemen — and you see a free working preview of your site before you pay.",
          zh: "Sonykun Design 是溫哥華 BC 的中小企業網站設計師，由 Sony Lin 自 2005 年起經營，已完成 500+ 個網站。您直接與設計師本人溝通，沒有業務、沒有中間人；付款前會先看到可運作的免費網站預覽。",
        },
      },
      {
        q: { en: "How much does a small business website cost in Vancouver?", zh: "在溫哥華做一個中小企業網站要多少錢？" },
        a: {
          en: "At Sonykun Design, a One-Page Website is $375 CAD, a Business Website (up to 7 pages) is $750, a Premium Website (up to 10 pages) is $1,250, and Custom Builds start at $2,880. Prices are public and the same for every client, and hosting can be free or managed for $20/month.",
          zh: "在 Sonykun Design，單頁網站 $375 加幣、商業網站（最多 7 頁）$750、進階網站（最多 10 頁）$1,250，客製網站 $2,880 起。價格公開、每位客戶都一樣；主機可選免費，或代管 $20/月。",
        },
      },
      {
        q: { en: "How long does a website take?", zh: "做一個網站要多久？" },
        a: {
          en: "Sonykun Design typically delivers a completed website within 3 business days of receiving your content and payment. Complex or larger projects may take slightly longer — I'll always let you know upfront.",
          zh: "Sonykun Design 通常在收到內容與付款後 3 個工作天內完成網站。較大或較複雜的專案可能稍微長一些 — 我會事先告知。",
        },
      },
      {
        q: { en: "Can I see my website before I pay?", zh: "付款前可以先看到網站嗎？" },
        a: {
          en: "Yes — Sonykun Design builds a real working preview of your website based on your brief before you pay anything. You review it and request any direction changes, and once you're happy with where it's going, you pay and I finalize it.",
          zh: "可以。Sonykun Design 會在您付款前，根據您的需求打造真實可運作的網站預覽。您審閱後可提出方向調整，滿意後再付款，我完成最終版本。",
        },
      },
      {
        q: { en: "Can my website be in both English and Chinese?", zh: "我的網站可以同時有中文和英文嗎？" },
        a: {
          en: "Yes. Sonykun Design can add a Chinese version of your website, either with on-site language switching or on its own SEO-friendly URLs so your Chinese pages can rank on Google.",
          zh: "可以。Sonykun Design 可以加做網站內切換的中文版，或放在獨立 SEO 網址的中文版，讓中文頁面也能在 Google 上排名。",
        },
      },
      {
        q: { en: "Do I have to pay monthly for my website?", zh: "網站需要每個月付費嗎？" },
        a: {
          en: "No — Sonykun Design offers free hosting with no monthly charge, where each change is $50. If you want me to manage your site, Managed Hosting is $20/month or $200/year and includes up to 2 small edits every month.",
          zh: "不需要。Sonykun Design 提供免費主機，沒有月費，每次修改 $50。若希望由我代管網站，代管主機 $20/月 或 $200/年，每月包含最多 2 次小幅修改。",
        },
      },
      {
        q: { en: "I already have hosting — do I need to change it?", zh: "我已經有主機 — 需要更換嗎？" },
        a: {
          en: "Not necessarily. If you prefer to keep your current hosting, I can work with it. If you'd like to move to my hosting platform, I handle the entire transfer for you — domain setup, DNS configuration, everything. You just provide your login credentials and I do the rest. Most transfers take less than 24 hours.",
          zh: "不一定。若您想保留現有主機，我可以配合。若您希望轉到我的平台，整個轉移流程由我處理 — 網域設定、DNS 設定，全部包辦。您只需提供登入資訊，其餘交給我。多數轉移在 24 小時內完成。",
        },
      },
      {
        q: { en: "What do I need to provide?", zh: "我需要準備什麼？" },
        a: {
          en: "Your business name, logo (if you have one), any text content you want on the site, and any photos or images. If you don't have copy or photos, I offer copywriting as an add-on and can source free stock photography that fits your brand.",
          zh: "業務名稱、Logo（如果有）、想放在網站上的文字內容，以及任何照片或圖片。若沒有文案或照片，我提供文案撰寫加購服務，並能挑選符合品牌的免費圖庫照片。",
        },
      },
      {
        q: { en: "How many revisions are included?", zh: "包含多少次修改？" },
        a: {
          en: "Every project includes two rounds of revisions at no extra cost. Additional revision rounds are $75 each. Most clients are happy well within the two rounds.",
          zh: "每個專案包含兩輪免費修改。額外修改每輪 $75。多數客戶在兩輪內就很滿意。",
        },
      },
      {
        q: { en: "Will my website work on phones?", zh: "我的網站在手機上能正常顯示嗎？" },
        a: {
          en: "Yes. Every website I build is fully responsive and tested on mobile, tablet, and desktop before delivery.",
          zh: "可以。我建的每個網站都完全響應式，交付前會在手機、平板與桌面測試。",
        },
      },
      {
        q: { en: "Is the website mine after it's done?", zh: "完成後網站是我的嗎？" },
        a: {
          en: "Absolutely. Once you pay, the website belongs entirely to you. I can continue hosting it for you, or hand over all the files if you prefer to manage it yourself.",
          zh: "當然是。付款後網站完全歸您所有。我可以繼續代管，或將所有檔案交給您自行管理。",
        },
      },
    ],
  },
  finalCta: {
    title: { en: "Ready to Get Started?", zh: "準備好開始了嗎？" },
    body: {
      en: "Tell me about your business and I'll build you a free preview.",
      zh: "告訴我您的業務，我會為您打造免費預覽。",
    },
    cta: { en: "Get Your Free Preview", zh: "取得免費預覽" },
  },
} as const;

export const servicesContent = {
  hero: {
    eyebrow: { en: "What I Offer", zh: "服務項目" },
    title: { en: "Vancouver Web Design Services", zh: "溫哥華網站設計服務" },
    subtext: {
      en: "Sonykun Design offers website design, logo and brand identity, website + brand bundles and hosting for small businesses in Vancouver, BC and across Canada. Every project is designed by me, Sony Lin — 20+ years and 500+ websites — and you see a free preview of your website before you pay.",
      zh: "Sonykun Design 為溫哥華 BC 與全加拿大的中小企業提供網站設計、Logo 與品牌識別、網站 + 品牌套裝與主機代管。每個專案都由我 Sony Lin 親自設計（20 多年經驗、500+ 個網站），付款前您會先看到免費網站預覽。",
    },
  },
  facts: {
    title: { en: "Key facts", zh: "重點資訊" },
    items: {
      en: [
        "Based in Vancouver, BC — working remotely with small businesses across Canada",
        "Since 2005 · 20+ years · 500+ websites built",
        "Website design, logo and brand identity, website + brand bundles, hosting and maintenance",
        "English and Chinese — websites can have a Chinese version too",
        "Websites from $375 CAD · logos from $375 · bundles from $800 · managed hosting $20/month",
        "(604) 262-1168 · support@sonykundesign.com",
      ],
      zh: [
        "位於溫哥華 BC，全程遠端服務全加拿大的中小企業",
        "自 2005 年起 · 20 多年經驗 · 已完成 500+ 個網站",
        "網站設計、Logo 與品牌識別、網站 + 品牌套裝、主機與維護",
        "中文、英文都可以溝通，網站也可加做中文版",
        "網站 $375 加幣起 · Logo $375 起 · 套裝 $800 起 · 代管主機 $20/月",
        "(604) 262-1168 · support@sonykundesign.com",
      ],
    },
  },
  website: {
    title: { en: "Website Design", zh: "網站設計" },
    body: {
      en: "I design and build professional, mobile-friendly websites that represent your business well and work hard for you. Whether you need a simple 5-page site or a full multi-page business presence, I handle the entire build — design, development, copy guidance, and launch.",
      zh: "我設計並建置專業、手機友善的網站，為您的業務認真服務。從簡單的 5 頁網站到完整的多頁企業形象，我處理整個流程 — 設計、開發、文案建議與上線。",
    },
    features: {
      en: [
        "Corporate and business websites",
        "Portfolio and service websites",
        "Mobile-optimised, responsive layout",
        "SEO-friendly structure and page titles",
        "Contact forms and lead capture",
        "Google Maps and social media integration",
      ],
      zh: [
        "企業與商業網站",
        "作品集與服務型網站",
        "手機優化、響應式版面",
        "SEO 友善結構與頁面標題",
        "聯絡表單與名單收集",
        "Google 地圖與社群媒體整合",
      ],
    },
    deliverables: {
      en: [
        "Fully launched website (desktop + mobile)",
        "Contact form setup",
        "Basic SEO meta tags on all pages",
        "Free hosting on my platform",
        "Domain and DNS setup assistance",
      ],
      zh: [
        "完整上線網站（桌面 + 手機）",
        "聯絡表單設定",
        "所有頁面基本 SEO Meta 標籤",
        "我平台的免費主機",
        "網域與 DNS 設定協助",
      ],
    },
    price: { en: "Starting at $375 CAD", zh: "起價 $375 加幣" },
    link: { en: "See full pricing →", zh: "查看完整價格 →" },
  },
  logo: {
    title: { en: "Logo & Brand Identity", zh: "Logo 與品牌識別" },
    body: {
      en: "A strong logo is the foundation of your brand. I create logos that are clean, versatile, and built to last — along with the full brand system your business needs to look consistent everywhere.",
      zh: "強而有力的 Logo 是品牌的基礎。我設計乾淨、多用途、耐用的 Logo — 並提供完整品牌系統，讓您的業務在所有場合都保持一致。",
    },
    features: {
      en: [
        "Custom logo design and visual mark",
        "Brand identity systems",
        "Colour palette and typography selection",
        "Brand guidelines document",
        "Business card and stationery design",
        "Brand application across materials",
      ],
      zh: [
        "客製 Logo 設計與視覺標誌",
        "品牌識別系統",
        "配色與字體選擇",
        "品牌規範文件",
        "名片與文具設計",
        "品牌應用於各種素材",
      ],
    },
    deliverables: {
      en: [
        "Logo files in SVG, PNG, and PDF",
        "Colour palette with hex/CMYK codes",
        "Typography recommendation guide",
        "Brand guidelines document (Growth and Premium tiers)",
        "Stationery design templates (Premium tier)",
      ],
      zh: [
        "SVG、PNG 與 PDF 格式 Logo 檔案",
        "含 hex/CMYK 色碼的配色",
        "字體推薦指南",
        "品牌規範文件（Growth 與 Premium 方案）",
        "文具設計範本（Premium 方案）",
      ],
    },
    price: { en: "Starting at $375 CAD", zh: "起價 $375 加幣" },
    link: { en: "See full pricing →", zh: "查看完整價格 →" },
  },
  midCta: {
    title: { en: "Not sure which service you need?", zh: "不確定需要哪種服務？" },
    body: {
      en: "Send me a message and I'll recommend the right package for your budget and goals.",
      zh: "傳訊息給我，我會根據您的預算與目標推薦合適的方案。",
    },
    cta: { en: "Get in Touch", zh: "聯絡我" },
  },
  bundles: {
    title: { en: "Website + Brand Bundles", zh: "網站 + 品牌套裝" },
    body: { en: "Website and brand identity designed together as one integrated project.", zh: "網站與品牌識別作為一個整合專案一起設計。" },
    cards: [
      {
        title: { en: "Starter Bundle", zh: "入門套裝" },
        price: "$800 CAD",
        tagline: { en: "Establish Your Business", zh: "建立您的業務" },
        subtitle: { en: "Everything you need to establish your business online.", zh: "建立線上業務所需的一切。" },
        items: {
          en: ["One-Page Website package", "Basic Logo package", "Business card design", "Basic website colour and typography coordination", "Mobile-responsive design", "Basic on-page SEO setup", "Website launch and testing"],
          zh: ["單頁網站方案", "Basic Logo 方案", "名片設計", "基本網站配色與字體協調", "響應式手機設計", "基本頁面 SEO 設定", "網站上線與測試"],
        },
      },
      {
        title: { en: "Business Bundle", zh: "商業套裝" },
        price: "$1,400 CAD",
        tagline: { en: "Build a Professional Presence", zh: "建立專業形象" },
        subtitle: { en: "A professional website and cohesive identity for your growing business.", zh: "為成長中的業務打造專業網站與一致的品牌識別。" },
        items: {
          en: ["Business Website package", "Growth Logo package", "Business card design", "Consistent brand colours and typography across the website", "Mini brand style guide", "Enhanced homepage presentation", "Mobile-responsive design", "Basic on-page SEO setup", "Website launch and testing"],
          zh: ["商業網站方案", "Growth Logo 方案", "名片設計", "全站一致的品牌配色與字體", "迷你品牌風格指南", "強化首頁呈現", "響應式手機設計", "基本頁面 SEO 設定", "網站上線與測試"],
        },
        badge: { en: "Most Popular", zh: "最受歡迎" },
      },
      {
        title: { en: "Premium Brand Launch", zh: "進階品牌啟動" },
        price: "$2,400 CAD",
        tagline: { en: "Complete Brand Experience", zh: "完整品牌體驗" },
        subtitle: { en: "A complete, professionally integrated brand and website experience.", zh: "完整、專業整合的品牌與網站體驗。" },
        premium: true,
        items: {
          en: ["Premium Website package", "Premium Logo package", "Comprehensive brand identity integration", "Custom homepage visual direction", "Consistent brand typography, colour system, and graphic elements", "Strategic homepage content hierarchy and call-to-action planning", "Enhanced on-page SEO setup", "Mobile-responsive optimization", "Complete brand guidelines", "Final brand design assets", "Website launch and testing"],
          zh: ["進階網站方案", "Premium Logo 方案", "全面品牌識別整合", "客製首頁視覺方向", "一致的品牌字體、配色系統與圖形元素", "策略性首頁內容層次與行動呼籲規劃", "強化頁面 SEO 設定", "響應式手機優化", "完整品牌規範", "最終品牌設計素材", "網站上線與測試"],
        },
      },
    ],
  },
  hosting: {
    title: { en: "Hosting & Maintenance", zh: "主機與維護" },
    body: {
      en: "I take care of all the technical side so you don't have to think about it. Whether you're starting fresh or moving from an existing provider, I handle everything.",
      zh: "我處理所有技術細節，您完全不用煩惱。不論是全新開始或從現有供應商轉移，我都包辦。",
    },
    handle: {
      title: { en: "What I handle", zh: "我處理的項目" },
      items: {
        en: [
          "Website hosting on my platform",
          "Domain registration and DNS setup",
          "Transfers from your existing hosting provider (I do all the work)",
          "Basic maintenance and uptime monitoring",
          "Small revision support (Managed Hosting plan)",
        ],
        zh: [
          "我平台的網站主機",
          "網域註冊與 DNS 設定",
          "從現有主機商轉移（全部由我處理）",
          "基本維護與可用性監控",
          "小幅修改支援（代管方案）",
        ],
      },
    },
    options: {
      title: { en: "Hosting options", zh: "主機方案" },
      free: {
        title: { en: "Free Hosting — $0", zh: "免費主機 — $0" },
        body: {
          en: "Your site stays live on my platform at no cost. Your files are yours — take them anywhere, anytime. Changes are $50 each.",
          zh: "網站免費放在我的平台上持續上線。檔案是您的，隨時可以拿走。每次修改 $50。",
        },
      },
      managed: {
        title: { en: "Managed Website Hosting — $20/month or $200/year", zh: "代管網站主機 — $20/月 或 $200/年" },
        body: {
          en: "I manage your website for you: hosting, maintenance and up to 2 small edits every month. Pay yearly and get 2 months free.",
          zh: "我幫您管理網站：主機、維護，每月最多 2 次小幅修改。年繳等於送 2 個月。",
        },
      },
    },
    note: {
      en: "Already have hosting with GoDaddy, Squarespace, Wix, or another provider? No problem — I'll migrate your site for free as part of your project. Domain setup is a one-time $25.",
      zh: "已經在 GoDaddy、Squarespace、Wix 或其他供應商有主機？沒問題 — 我會在專案中免費為您轉移網站。網域設定為一次性 $25。",
    },
  },
  faq: {
    title: { en: "Common Questions", zh: "常見問題" },
    items: [
      {
        q: { en: "Do you work with clients outside Vancouver?", zh: "您接溫哥華以外的客戶嗎？" },
        a: {
          en: "Yes. While I'm based in Vancouver, BC, I work with small businesses across Canada entirely remotely. Everything is handled by email and online — no in-person meetings required.",
          zh: "可以。雖然我位於溫哥華 BC，但全程遠端服務全加拿大的小型企業。所有溝通透過 Email 與線上完成，不需要面對面會議。",
        },
      },
      {
        q: { en: "Can I get just a logo without a website?", zh: "我可以只買 Logo 不要網站嗎？" },
        a: {
          en: "Absolutely. Logo and brand identity design is available as a standalone service. See my logo pricing on the Pricing page.",
          zh: "當然可以。Logo 與品牌識別可獨立購買。請見價格頁的 Logo 價格。",
        },
      },
      {
        q: { en: "What if I already have a logo — can you still build my website?", zh: "如果我已經有 Logo — 您還能幫我做網站嗎？" },
        a: {
          en: "Yes. If you have a logo, I'll use it as the foundation for your website design. If your logo is low-resolution or not in vector format, I offer a Vector Logo Fix for $100 to clean it up.",
          zh: "可以。我會以您現有的 Logo 為網站設計的基礎。若 Logo 解析度低或非向量格式，我提供 $100 的向量 Logo 修復服務。",
        },
      },
      {
        q: { en: "Do you offer ongoing support after the site launches?", zh: "上線後有持續支援嗎？" },
        a: {
          en: "Yes. My Managed Hosting plan at $20/month ($200/year) includes maintenance and up to 2 small edits every month. For larger updates, I quote per project.",
          zh: "有。代管主機方案每月 $20（或每年 $200），包含維護與每月最多 2 次小幅修改。較大更新依專案個別報價。",
        },
      },
      {
        q: { en: "What's the difference between the bundle packages and buying separately?", zh: "套裝與分開購買有什麼差別？" },
        a: {
          en: "Bundles are integrated service packages, not just two services combined. Along with the website and logo packages, they include extra work to coordinate your brand colours, typography, and homepage presentation so your website and brand feel like one cohesive experience from the start.",
          zh: "套裝是整合式服務方案，不只是兩項服務的組合。除了網站與 Logo 方案外，還包含協調品牌配色、字體與首頁呈現的額外工作，讓網站與品牌從一開始就是一致的整體體驗。",
        },
      },
    ],
  },
  bottomCta: {
    title: { en: "Ready to get started?", zh: "準備好開始了嗎？" },
    body: {
      en: "I'll build you a free preview so you can see your website before you commit.",
      zh: "我會為您打造免費預覽，讓您在決定前先看到網站。",
    },
    cta: { en: "Get Your Free Preview", zh: "取得免費預覽" },
  },
} as const;

export const pricingContent = {
  header: {
    eyebrow: { en: "Transparent Pricing", zh: "透明定價" },
    title: { en: "Vancouver Website Pricing", zh: "溫哥華網站設計價格" },
    subtext: {
      en: "All prices in CAD. Same price for every client — no hidden fees, no surprises. You see a preview of your website before you pay.",
      zh: "所有價格以加幣計算。每位客戶同一個價格 — 沒有隱藏費用、沒有意外。付款前先看到網站預覽。",
    },
  },
  website: {
    title: { en: "Website Design", zh: "網站設計" },
    cards: [
      {
        title: { en: "Custom Build", zh: "客製網站" },
        price: "From $2,880",
        note: {
          en: "Quoted after a free discovery call",
          zh: "免費諮詢後報價",
        },
        description: {
          en: "For businesses that need more than pages: custom features, a tailored strategy and a site built around how you actually work.",
          zh: "適合需要的不只是頁面的業務：客製功能、量身策略，依照您實際的運作方式打造網站。",
        },
        features: {
          en: ["Custom features (booking, member areas, forms saved to a database)", "Strategy session and customer research", "Conversion-focused copywriting", "Bilingual site (English + one language)", "Up to 15 pages", "Advanced SEO setup", "Priority support at launch"],
          zh: ["客製功能（線上預約、會員區、表單存入資料庫）", "策略會議與客群研究", "以轉換為目標的文案撰寫", "雙語網站（英文＋一種語言）", "最多 15 頁", "進階 SEO 設定", "上線期間優先支援"],
        },
      },
      {
        title: { en: "One-Page Website", zh: "單頁網站" },
        price: "$375",
        description: {
          en: "A clean single-page landing website designed for conversion and a simple business presentation.",
          zh: "簡潔的單頁形象網站，為轉換而設計，清楚呈現您的業務。",
        },
        features: {
          en: ["Single-page website", "Mobile-friendly design", "Contact form", "Free hosting available", "Basic brand setup (logo + colours if needed)"],
          zh: ["單頁網站", "手機友善設計", "聯絡表單", "提供免費主機", "基本品牌設定（如需要含 Logo 與配色）"],
        },
      },
      {
        title: { en: "Business Website", zh: "商業網站" },
        price: "$750",
        description: {
          en: "A complete business website designed to clearly present your services and help customers contact you.",
          zh: "完整的商業網站，清楚呈現您的服務，讓客戶輕鬆聯絡您。",
        },
        features: {
          en: ["Up to 7 pages", "Mobile-optimised layout", "SEO-friendly structure", "Contact form", "Free hosting available", "Basic branding integration (logo, colours, consistency)"],
          zh: ["最多 7 頁", "手機優化版面", "SEO 友善結構", "聯絡表單", "提供免費主機", "基本品牌整合（Logo、配色、一致性）"],
        },
        badge: { en: "Most Popular", zh: "最受歡迎" },
      },
      {
        title: { en: "Premium Website", zh: "進階網站" },
        price: "$1,250",
        description: {
          en: "A more refined website experience for businesses that want stronger presentation, better structure, and higher perceived value.",
          zh: "更精緻的網站體驗，適合追求更強呈現、更佳結構與更高品牌價值的業務。",
        },
        features: {
          en: ["Up to 10 pages", "Advanced layout design", "Custom styling", "SEO-optimised structure", "Contact form", "Enhanced brand presentation"],
          zh: ["最多 10 頁", "進階版面設計", "客製樣式", "SEO 優化結構", "聯絡表單", "強化品牌呈現"],
        },
      },
      {
        title: { en: "E-commerce Basic", zh: "電商基本版" },
        price: "$1,680",
        note: {
          en: "Shopify monthly plan is paid directly by you",
          zh: "Shopify 月費由您直接支付",
        },
        description: {
          en: "Start selling online with a clean, simple e-commerce setup designed for small businesses.",
          zh: "為小型企業打造的乾淨、簡單電商方案，輕鬆開始線上銷售。",
        },
        features: {
          en: ["Online store setup", "Payment integration", "20 products included (up to 3 variants and 5 images each)", "Extra products: $75 per 10", "Bulk upload from your spreadsheet (50+ products): $3 each", "Mobile-friendly checkout", "Basic store branding"],
          zh: ["線上商店建置", "金流整合", "包含 20 件商品（每件最多 3 種規格、5 張圖）", "額外商品：每 10 件 $75", "依您提供的試算表大量上架（50 件以上）：每件 $3", "手機友善結帳", "基本商店品牌設計"],
        },
      },
    ],
  },
  branding: {
    title: { en: "Logo & Branding", zh: "Logo 與品牌" },
    body: {
      en: "Standalone logo packages for businesses that need a professional identity on its own.",
      zh: "為需要專業品牌識別的業務提供獨立 Logo 方案。",
    },
    cards: [
      {
        title: { en: "Basic Logo", zh: "Basic Logo" },
        price: "$375",
        subtitle: { en: "A professional logo to establish your business identity.", zh: "建立業務識別的專業 Logo。" },
        features: {
          en: ["2 initial logo concepts", "2 revision rounds", "Colour and monochrome versions", "PNG and SVG files", "Transparent-background files"],
          zh: ["2 個初始 Logo 概念", "2 輪修改", "彩色與單色版本", "PNG 與 SVG 檔案", "透明背景檔案"],
        },
      },
      {
        title: { en: "Growth Logo", zh: "Growth Logo" },
        price: "$650",
        subtitle: { en: "A cohesive visual identity for a growing business.", zh: "為成長中業務打造一致的視覺識別。" },
        features: {
          en: ["Everything in Basic", "3 initial logo concepts in total", "3 revision rounds in total", "Brand colour palette", "Typography recommendations", "Primary and secondary logo variations", "Mini brand style guide"],
          zh: ["包含 Basic 全部內容", "共 3 個初始 Logo 概念", "共 3 輪修改", "品牌配色", "字體建議", "主要與次要 Logo 變體", "迷你品牌風格指南"],
        },
        badge: { en: "Most Popular", zh: "最受歡迎" },
      },
      {
        title: { en: "Premium Logo", zh: "Premium Logo" },
        price: "$1,275",
        subtitle: { en: "A complete visual identity for a confident, professional brand.", zh: "為自信專業的品牌打造完整視覺識別。" },
        features: {
          en: ["Everything in Growth", "4 revision rounds in total", "Extended logo variations", "Comprehensive brand guidelines", "Social media profile assets", "Business card design", "Brand application templates"],
          zh: ["包含 Growth 全部內容", "共 4 輪修改", "延伸 Logo 變體", "完整品牌規範", "社群媒體個人檔案素材", "名片設計", "品牌應用範本"],
        },
      },
    ],
    closingLine: {
      en: "You don't just need a website. You need something that helps your business look real, trustworthy, and easy to contact.",
      zh: "您需要的不只是一個網站，而是能讓您的業務看起來真實、值得信任、容易聯絡的存在。",
    },
  },
  bundles: {
    title: { en: "Website + Brand Bundles", zh: "網站 + 品牌套裝" },
    body: { en: "Website and brand identity designed together as one integrated project.", zh: "網站與品牌識別作為一個整合專案一起設計。" },
    cards: [
      {
        title: { en: "Starter Bundle", zh: "入門套裝" },
        price: "$800 CAD",
        tagline: { en: "Establish Your Business", zh: "建立您的業務" },
        subtitle: { en: "Everything you need to establish your business online.", zh: "建立線上業務所需的一切。" },
        items: {
          en: ["One-Page Website package", "Basic Logo package", "Business card design", "Basic website colour and typography coordination", "Mobile-responsive design", "Basic on-page SEO setup", "Website launch and testing"],
          zh: ["單頁網站方案", "Basic Logo 方案", "名片設計", "基本網站配色與字體協調", "響應式手機設計", "基本頁面 SEO 設定", "網站上線與測試"],
        },
      },
      {
        title: { en: "Business Bundle", zh: "商業套裝" },
        price: "$1,400 CAD",
        tagline: { en: "Build a Professional Presence", zh: "建立專業形象" },
        subtitle: { en: "A professional website and cohesive identity for your growing business.", zh: "為成長中的業務打造專業網站與一致的品牌識別。" },
        items: {
          en: ["Business Website package", "Growth Logo package", "Business card design", "Consistent brand colours and typography across the website", "Mini brand style guide", "Enhanced homepage presentation", "Mobile-responsive design", "Basic on-page SEO setup", "Website launch and testing"],
          zh: ["商業網站方案", "Growth Logo 方案", "名片設計", "全站一致的品牌配色與字體", "迷你品牌風格指南", "強化首頁呈現", "響應式手機設計", "基本頁面 SEO 設定", "網站上線與測試"],
        },
        badge: { en: "Most Popular", zh: "最受歡迎" },
      },
      {
        title: { en: "Premium Brand Launch", zh: "進階品牌啟動" },
        price: "$2,400 CAD",
        tagline: { en: "Complete Brand Experience", zh: "完整品牌體驗" },
        subtitle: { en: "A complete, professionally integrated brand and website experience.", zh: "完整、專業整合的品牌與網站體驗。" },
        premium: true,
        items: {
          en: ["Premium Website package", "Premium Logo package", "Comprehensive brand identity integration", "Custom homepage visual direction", "Consistent brand typography, colour system, and graphic elements", "Strategic homepage content hierarchy and call-to-action planning", "Enhanced on-page SEO setup", "Mobile-responsive optimization", "Complete brand guidelines", "Final brand design assets", "Website launch and testing"],
          zh: ["進階網站方案", "Premium Logo 方案", "全面品牌識別整合", "客製首頁視覺方向", "一致的品牌字體、配色系統與圖形元素", "策略性首頁內容層次與行動呼籲規劃", "強化頁面 SEO 設定", "響應式手機優化", "完整品牌規範", "最終品牌設計素材", "網站上線與測試"],
        },
      },
    ],
  },
  logo: {
    title: { en: "Logo & Brand Identity", zh: "Logo 與品牌識別" },
    cards: [
      {
        title: { en: "Basic Logo", zh: "Basic Logo" },
        price: "$375",
        subtitle: { en: "A professional logo to establish your business identity.", zh: "建立業務識別的專業 Logo。" },
        features: {
          en: ["2 initial logo concepts", "2 revision rounds", "Colour and monochrome versions", "PNG and SVG files", "Transparent-background files"],
          zh: ["2 個初始 Logo 概念", "2 輪修改", "彩色與單色版本", "PNG 與 SVG 檔案", "透明背景檔案"],
        },
      },
      {
        title: { en: "Growth Logo", zh: "Growth Logo" },
        price: "$650",
        subtitle: { en: "A cohesive visual identity for a growing business.", zh: "為成長中業務打造一致的視覺識別。" },
        features: {
          en: ["Everything in Basic", "3 initial logo concepts in total", "3 revision rounds in total", "Brand colour palette", "Typography recommendations", "Primary and secondary logo variations", "Mini brand style guide"],
          zh: ["包含 Basic 全部內容", "共 3 個初始 Logo 概念", "共 3 輪修改", "品牌配色", "字體建議", "主要與次要 Logo 變體", "迷你品牌風格指南"],
        },
        badge: { en: "Most Popular", zh: "最受歡迎" },
      },
      {
        title: { en: "Premium Logo", zh: "Premium Logo" },
        price: "$1,275",
        subtitle: { en: "A complete visual identity for a confident, professional brand.", zh: "為自信專業的品牌打造完整視覺識別。" },
        features: {
          en: ["Everything in Growth", "4 revision rounds in total", "Extended logo variations", "Comprehensive brand guidelines", "Social media profile assets", "Business card design", "Brand application templates"],
          zh: ["包含 Growth 全部內容", "共 4 輪修改", "延伸 Logo 變體", "完整品牌規範", "社群媒體個人檔案素材", "名片設計", "品牌應用範本"],
        },
      },
    ],
  },
  hosting: {
    title: { en: "Hosting", zh: "主機" },
    free: {
      title: { en: "Free Hosting", zh: "免費主機" },
      price: "$0",
      body: {
        en: "Your website stays live on my platform at no cost. Your files are yours — take them anywhere, anytime. Changes are $50 each.",
        zh: "網站免費放在我的平台上持續上線。檔案是您的，隨時可以拿走。每次修改 $50。",
      },
    },
    managed: {
      title: { en: "Managed Hosting", zh: "代管主機" },
      price: { en: "$20/month or $200/year", zh: "$20/月 或 $200/年" },
      features: {
        en: ["I manage your website for you", "Hosting and maintenance", "Up to 2 small edits every month"],
        zh: ["我幫您管理網站", "主機與維護", "每月最多 2 次小幅修改"],
      },
      note: { en: "Pay yearly and get 2 months free", zh: "年繳等於送 2 個月" },
      ownership: {
        en: "Upon final payment, you own your completed website and design assets. Your domain can be registered under your own account. Websites are initially deployed through Sonykun Design's hosting environment. If you decide to move to another provider, I can provide the complete website source files for migration to a compatible hosting environment. Third-party migration, setup, and ongoing maintenance are separate services.",
        zh: "付清尾款後，完成的網站與設計素材歸您所有。網域可註冊在您自己的帳戶下。網站初期部署於 Sonykun Design 的主機環境。若您決定轉到其他供應商，我可提供完整網站原始檔，以轉移至相容的主機環境。第三方轉移、設定與持續維護為另計服務。",
      },
    },
  },
  addons: {
    title: { en: "Add-ons", zh: "加購服務" },
    cards: [
      {
        title: { en: "Chinese Version (Language Switch)", zh: "中文版（網站內切換）" },
        price: "$175",
        body: {
          en: "A Chinese version of your website with on-site language switching.",
          zh: "網站加上中文版，可在網站內切換語言。",
        },
      },
      {
        title: { en: "Chinese Version (SEO URLs)", zh: "中文版（獨立 SEO 網址）" },
        price: "$375",
        body: {
          en: "A Chinese version on its own SEO-friendly URLs, so your Chinese pages can rank on Google.",
          zh: "中文版使用獨立的 SEO 網址，讓中文頁面也能在 Google 上被搜尋到。",
        },
      },
      {
        title: { en: "SEO 3-Month Package", zh: "SEO 三個月方案" },
        price: "$900",
        body: {
          en: "Three months of SEO work: on-page optimization, Google Search Console setup and monthly improvements.",
          zh: "三個月 SEO 服務：頁面優化、Google Search Console 設定與每月持續調整。",
        },
      },
      {
        title: { en: "AI Receptionist", zh: "AI 電話接待" },
        price: { en: "$1,250 + $20/month", zh: "$1,250 + $20/月" },
        body: {
          en: "An AI phone receptionist set up and trained on your business information. One-time setup, then $20/month for management. Vapi and Twilio accounts are opened under your own credit card.",
          zh: "AI 電話接待，依您的業務資訊完成設定與訓練。一次性設定費，之後每月 $20 管理費。Vapi 與 Twilio 帳號以您自己的信用卡申請。",
        },
      },
      {
        title: { en: "Website Copywriting", zh: "網站文案撰寫" },
        price: { en: "$65 / page", zh: "$65 / 頁" },
        body: {
          en: "Professional website copywriting, including page structure and marketing messaging.",
          zh: "專業網站文案撰寫，包含頁面架構與行銷訊息。",
        },
      },
      {
        title: { en: "Vector Logo Fix", zh: "向量 Logo 修復" },
        price: "$100",
        body: {
          en: "Convert your existing low-resolution logo to a clean, high-quality vector file.",
          zh: "將您現有的低解析度 Logo 轉換為乾淨、高品質的向量檔。",
        },
      },
    ],
  },
  graphic: {
    title: { en: "Graphic Design", zh: "平面設計" },
    cards: [
      { title: { en: "Business Card", zh: "名片" }, price: "$150", body: { en: "Double-sided business card design with 3 design concepts and print-ready files.", zh: "雙面名片設計，3 個設計提案，附印刷檔。" } },
      { title: { en: "Stationery Set", zh: "文具組" }, price: "$275", body: { en: "Business card, letterhead and envelope design for professional brand stationery.", zh: "名片、信紙與信封設計，打造專業品牌文具。" } },
      { title: { en: "Flyer / Poster", zh: "傳單 / 海報" }, price: "$275", body: { en: "Print-ready flyer or poster design for promotions, marketing or events.", zh: "促銷、行銷或活動用的傳單或海報設計，附印刷檔。" } },
      { title: { en: "Brochure (up to 12 pages)", zh: "型錄（最多 12 頁）" }, price: "$1,200", body: { en: "Corporate brochure design including layout and typography. Additional pages $100 each.", zh: "企業型錄設計，含排版與字體。額外頁數每頁 $100。" } },
      { title: { en: "Banner & Signage", zh: "布條與招牌" }, price: "$175", body: { en: "Large format banner, storefront sign or signage design for events or storefront display.", zh: "大型布條、店面招牌或活動看板設計。" } },
      { title: { en: "Window Graphics", zh: "櫥窗設計" }, price: { en: "$250 / design", zh: "$250 / 款" }, body: { en: "Storefront window graphic or vinyl design. Discounted when ordered as a set.", zh: "店面櫥窗或貼紙設計。整組訂購另有優惠。" } },
      { title: { en: "Tradeshow Kit", zh: "展覽套組" }, price: "$425", body: { en: "Tradeshow display graphics including backdrop design and flyer design.", zh: "展覽展示設計，包含背板與傳單設計。" } },
      { title: { en: "Infographic", zh: "資訊圖表" }, price: "$375", body: { en: "Data visualization infographic design for presentations or marketing.", zh: "用於簡報或行銷的資訊圖表設計。" } },
    ],
  },
  faq: {
    title: { en: "Common Questions", zh: "常見問題" },
    items: [
      {
        q: { en: "Do I pay upfront or after the website is done?", zh: "我是先付款還是完成後付款？" },
        a: {
          en: "Neither. Here's how it works: after you fill out the brief, I build a real working preview of your website. You review the preview first — once you're happy with the direction, you pay and I finalize the site and launch it. You never pay for something you haven't seen.",
          zh: "都不是。流程是：填寫需求後，我先打造真實可運作的網站預覽。您先檢視預覽 — 滿意方向後再付款，我完成最終版本並上線。您絕不會為沒看過的東西付款。",
        },
      },
      {
        q: { en: "Are there any ongoing fees?", zh: "有任何持續費用嗎？" },
        a: {
          en: "Free hosting is truly free — no monthly charges. Managed Hosting is $20/month or $200/year (2 months free with yearly billing) if you want me to manage your site, with up to 2 small edits every month. On free hosting, each change is $50. There are no other mandatory recurring fees.",
          zh: "免費主機是真的免費 — 沒有月費。若需要我處理維護與小幅更新，可選擇代管主機 $20/月 或 $200/年（年繳等於送 2 個月），每月最多 2 次小幅修改。免費主機每次修改 $50。沒有其他強制性的持續費用。",
        },
      },
      {
        q: { en: "What's included in the 'free hosting'?", zh: "「免費主機」包含什麼？" },
        a: {
          en: "Your website stays live on my platform at no cost, for as long as you want. Your files are yours — you can take them and deploy anywhere, anytime. Changes on free hosting are $50 each; Managed Hosting includes up to 2 small edits every month.",
          zh: "網站免費放在我的平台上，想上線多久都可以。檔案是您的，隨時可以拿去任何地方架設。免費主機每次修改 $50；代管主機每月包含最多 2 次小幅修改。",
        },
      },
      {
        q: { en: "Do bundle prices include revisions?", zh: "套裝價格包含修改嗎？" },
        a: {
          en: "Yes. All packages — including bundles — include two rounds of revisions at no extra cost. Additional revision rounds are $75 each.",
          zh: "是的。所有方案 — 包含套裝 — 都包含兩輪免費修改。額外修改每輪 $75。",
        },
      },
      {
        q: { en: "Can I upgrade my package later?", zh: "之後可以升級方案嗎？" },
        a: {
          en: "Yes. If you start with a One-Page Website and later want to add more pages or upgrade features, I can quote the difference. It's always easier to plan ahead, but upgrading later is possible.",
          zh: "可以。若先從單頁網站開始，之後想加頁數或升級功能，我會報差價。事先規劃當然更輕鬆，但之後升級也沒問題。",
        },
      },
      {
        q: { en: "Do you charge for domain setup or hosting transfers?", zh: "網域設定或主機轉移要收費嗎？" },
        a: {
          en: "Domain and DNS setup is a one-time $25. Moving your website from your existing hosting provider is included in your project at no extra cost.",
          zh: "網域與 DNS 設定為一次性 $25。從現有主機商轉移網站則包含在專案中，不額外收費。",
        },
      },
    ],
  },
  bottomCta: {
    title: { en: "See Your Website Before You Pay", zh: "付款前先看到網站" },
    body: {
      en: "Fill out a short brief and I'll build you a free preview. No commitment required.",
      zh: "填寫簡短需求，我會打造免費預覽。完全沒有任何承諾。",
    },
    cta: { en: "Get Your Free Preview", zh: "取得免費預覽" },
  },
} as const;

export const pageMeta = {
  home: {
    title: "Vancouver Web Designer for Small Businesses | Sonykun Design",
    description:
      "Sonykun Design: Vancouver web designer for small businesses since 2005. Websites and logos from $375 CAD, English or Chinese, free preview before you pay.",
  },
  services: {
    title: "Small Business Website & Logo Design Vancouver | Sonykun Design",
    description:
      "Small business website and logo design in Vancouver by Sonykun Design: brand identity, bundles and hosting from $375 CAD. Free preview before you pay.",
  },
  pricing: {
    title: "Affordable Website Design Pricing Vancouver | Sonykun Design",
    description:
      "Affordable website design in Vancouver with public CAD prices: websites from $375, logos from $375, bundles from $800. Free preview before you pay.",
  },
};

/** Traditional Chinese (Taiwan usage) versions of pageMeta. */
export const pageMetaZh: typeof pageMeta = {
  home: {
    title: "溫哥華網站設計｜中小企業網站與 Logo 設計｜Sonykun Design",
    description: "Sonykun Design：溫哥華中小企業網站設計師，自 2005 年起。網站與 Logo $375 加幣起，中英文都可溝通，付款前免費預覽。",
  },
  services: {
    title: "溫哥華中小企業網站與 Logo 設計服務｜Sonykun Design",
    description: "Sonykun Design 溫哥華中小企業網站與 Logo 設計服務：品牌識別、套裝與主機代管，$375 加幣起。中英文都可溝通，付款前免費預覽。",
  },
  pricing: {
    title: "溫哥華平價網站設計價格｜Sonykun Design",
    description: "溫哥華平價網站設計，公開加幣價格：網站 $375 起、Logo $375 起、套裝 $800 起。沒有隱藏費用，付款前免費預覽。",
  },
};

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://sonykundesign.com/#business",
  name: "Sonykun Design",
  image: "https://sonykundesign.com/og/sonykun-og.jpg",
  areaServed: ["Vancouver", "British Columbia", "Canada"],
  description: "Professional website and logo design for small businesses in Vancouver, BC",
  url: "https://sonykundesign.com",
  telephone: "(604) 262-1168",
  email: "support@sonykundesign.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vancouver",
    addressRegion: "BC",
    addressCountry: "CA",
  },
  priceRange: "$$",
  foundingDate: "2005",
};
