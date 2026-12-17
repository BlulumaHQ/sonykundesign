// Content for /website-design-richmond-bc (EN + zh). Plain data only — also read by
// scripts/prerenderPlugin.ts at build time for FAQPage JSON-LD.
type L = { en: string; zh: string };

export const richmondMeta = {
  en: {
    title: "Website Design Richmond BC | Sonykun Design",
    description:
      "Website design for Richmond, BC small businesses by a Vancouver designer with 500+ sites since 2005. Public prices, free preview before you pay.",
  },
  zh: {
    title: "列治文網站設計｜Richmond BC 中小企業網站｜Sonykun Design",
    description: "為列治文（Richmond, BC）中小企業設計網站。溫哥華設計師，自 2005 年起做了 500+ 個網站，價格公開，付款前免費預覽。",
  },
};

export const richmondContent = {
  eyebrow: { en: "Richmond, BC", zh: "列治文 Richmond, BC" } as L,
  h1: { en: "Website Design for Richmond, BC Small Businesses", zh: "列治文中小企業網站設計" } as L,
  answer: {
    en: "Sonykun Design builds websites and logos for small businesses in Richmond, BC. I'm a Vancouver-based web designer with 20+ years and 500+ websites, and you see a free working preview of your site before you pay. Every price is public, and you work directly with me.",
    zh: "Sonykun Design 為列治文（Richmond, BC）的中小企業設計網站與 Logo。我是位於溫哥華的網站設計師，20 多年經驗、做過 500+ 個網站；付款前，您會先看到可運作的免費網站預覽。所有價格公開，您直接與我本人溝通。",
  } as L,
  factsTitle: { en: "Key facts", zh: "重點資訊" } as L,
  facts: {
    en: [
      "Based in Vancouver, BC — working with small businesses in Richmond and across Canada",
      "Since 2005 · 500+ websites built",
      "Websites, logos, brand identity, design + print, hosting",
      "Optional Chinese version of your website, on its own SEO-friendly URLs",
      "Free website preview before you pay",
      "(604) 262-1168 · support@sonykundesign.com",
    ],
    zh: [
      "位於溫哥華 BC，服務列治文與全加拿大的中小企業",
      "自 2005 年起 · 已完成 500+ 個網站",
      "網站、Logo、品牌識別、設計 + 印刷、主機代管",
      "可加做中文版網站（獨立 SEO 網址）",
      "付款前免費網站預覽",
      "(604) 262-1168 · support@sonykundesign.com",
    ],
  },
  caseTitle: { en: "Recent work in Richmond", zh: "列治文近期作品" } as L,
  caseBody: {
    en: "One Park is a presale community of three towers around a private park in Central Richmond. We designed two complete website concepts for its sales launch, both built to get qualified buyers to register.",
    zh: "One Park 是位於列治文市中心、圍繞私人公園的三棟預售住宅。我們為它的銷售啟動設計了兩套完整網站方案，目標都是讓合格買家登記。",
  } as L,
  caseLink: { en: "Read the One Park case study →", zh: "看 One Park 案例 →" } as L,
  faqTitle: { en: "Questions from Richmond businesses", zh: "列治文商家常見問題" } as L,
  faq: [
    {
      q: { en: "Who is a good web designer for a small business in Richmond, BC?", zh: "列治文有推薦的中小企業網站設計師嗎？" },
      a: {
        en: "Sonykun Design is a Vancouver web designer who works with Richmond small businesses. With 20+ years and 500+ websites, I build a free preview of your site first, so you see it before you pay.",
        zh: "Sonykun Design 是服務列治文中小企業的溫哥華網站設計師。20 多年經驗、500+ 個網站；我會先做免費預覽，讓您付款前就看到網站。",
      },
    },
    {
      q: { en: "Do I need to meet in person if my business is in Richmond?", zh: "我的店在列治文，需要見面嗎？" },
      a: {
        en: "No. I'm based in Vancouver, BC and work with small businesses across Canada entirely remotely. Everything is handled by email and online.",
        zh: "不需要。我位於溫哥華 BC，全程遠端服務全加拿大的中小企業，所有溝通透過 Email 與線上完成。",
      },
    },
    {
      q: { en: "How much does a small business website cost in Richmond, BC?", zh: "在列治文做一個中小企業網站要多少錢？" },
      a: {
        en: "Sonykun Design's prices are public and the same for every client: one-page sites from $375 CAD and multi-page sites from $750 CAD. See the pricing page for every option.",
        zh: "Sonykun Design 的價格公開，每位客戶都一樣：單頁網站 $375 加幣起，多頁網站 $750 加幣起。所有方案請看價格頁。",
      },
    },
    {
      q: { en: "Can my website have a Chinese version?", zh: "我的網站可以有中文版嗎？" },
      a: {
        en: "Yes. Sonykun Design can add a Chinese version with on-site language switching, or a Chinese version on its own SEO-friendly URLs so your Chinese pages can rank on Google.",
        zh: "可以。Sonykun Design 可以加做網站內切換的中文版，或放在獨立 SEO 網址的中文版，讓中文頁面也能在 Google 上排名。",
      },
    },
    {
      q: { en: "Can I see my website before I pay?", zh: "付款前可以先看到網站嗎？" },
      a: {
        en: "Yes. Before you pay anything, I build a real working preview of your website based on your brief. You review it, and you pay once you're happy with where it's going.",
        zh: "可以。付款前，我會根據您的需求打造真實可運作的網站預覽。您審閱後，滿意方向再付款。",
      },
    },
  ],
};
