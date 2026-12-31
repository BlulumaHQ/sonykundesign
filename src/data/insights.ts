// Insight articles, English + Traditional Chinese (/zh-cn is converted automatically). Newest first.
// No "@/..." imports: scripts/prerenderPlugin.ts reads this file too.
export type Block =
  | { t: "p"; x: string }
  | { t: "h"; x: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "img"; src: string; alt: string; w: number; h: number; view?: "before" | "after" };

interface Copy { title: string; seoTitle: string; description: string; blocks: Block[] }
export interface Insight {
  slug: string;
  date: string;
  cover: { src: string; w: number; h: number; alt: { en: string; zh: string } };
  en: Copy;
  zh: Copy;
}

export const INSIGHTS_META = {
  en: { title: "Website Tips for Small Businesses | Sonykun Design", description: "Plain advice on websites, from a Vancouver designer with 20 years of experience: what to fix first and how to check it yourself." },
  zh: { title: "小店網站文章｜Sonykun Design 溫哥華", description: "溫哥華設計師 20 年經驗寫給小店老闆：網站先修哪裡、怎麼自己檢查。" },
};

export const insights: Insight[] = [
  {
    slug: "small-business-website-checklist",
    date: "2026-12-31",
    cover: {
  "src": "/images/insights/salon-owner-checking-website-on-phone.webp",
  "w": 1536,
  "h": 1024,
  "alt": {
    "en": "A salon owner checking his website on his phone before opening",
    "zh": "髮廊老闆開店前用手機檢查自己的網站"
  }
},
    en: {
  "title": "5 things your small business website needs this year",
  "seoTitle": "5 Things Your Small Business Website Needs This Year | Sonykun Design",
  "description": "A short checklist from a Vancouver web designer with 20 years of experience. Test your own site in 15 minutes with just your phone.",
  "blocks": [
    {
      "t": "p",
      "x": "You can check all five of these yourself, on your phone, in about 15 minutes. I'm a designer in Vancouver and I've been doing this for 20 years. When a shop owner tells me the website \"doesn't do anything\", one of these is usually the reason."
    },
    {
      "t": "h",
      "x": "1. A first screen that says what you do and where"
    },
    {
      "t": "p",
      "x": "Open your homepage and don't scroll. Can a stranger tell what you sell, which neighbourhood you're in, and what to do next? \"Welcome to our website\" answers none of those. \"Hair colour and cuts in Kitsilano. Book online.\" answers all three."
    },
    {
      "t": "h",
      "x": "2. A contact form you have tested this month"
    },
    {
      "t": "p",
      "x": "Fill in your own form with your personal email. Then wait. Did the message reach you? Did it land in spam? Did the customer get any reply?"
    },
    {
      "t": "p",
      "x": "Forms break quietly. A password changes, a site moves, an inbox fills up, and the page still says \"Thank you\". If you only fix one thing after reading this, fix this one."
    },
    {
      "t": "h",
      "x": "3. Prices, or at least a starting price"
    },
    {
      "t": "p",
      "x": "I publish my prices, and everyone gets the same ones. Shop owners often worry that a price will scare people away. It does turn some people away, mostly the ones who were never going to buy. The rest arrive already knowing they can afford you."
    },
    {
      "t": "p",
      "x": "If your work is custom, write \"from $___\" and explain what changes the number."
    },
    {
      "t": "h",
      "x": "4. Real photos of your real place"
    },
    {
      "t": "p",
      "x": "Customers want to see the door they will walk through and the person who will help them. Ten honest photos taken in daylight do more than a perfect stock picture of someone else's shop. Check that the food, the staff and the storefront are still what people will find today."
    },
    {
      "t": "h",
      "x": "5. Text that Google and AI assistants can read"
    },
    {
      "t": "p",
      "x": "People now ask ChatGPT for a dentist or a bakery the way they used to ask Google. Those tools need plain text on the page. If your services and hours exist only inside images, or only show up after a script runs, they may see an empty page."
    },
    {
      "t": "p",
      "x": "I got caught by this myself. This December I found that several pages on my own site showed fine in a browser but gave search tools almost no text. I fixed it, page by page. If it can happen to a web designer, it's worth checking yours."
    },
    {
      "t": "p",
      "x": "A quick test: try to select your opening hours and services with your mouse. If you can't highlight the words, they're probably an image."
    },
    {
      "t": "h",
      "x": "Your 15-minute check"
    },
    {
      "t": "ul",
      "items": [
        "First screen says what, where and what next",
        "Test message arrived, and got a reply",
        "At least one starting price",
        "Photos match the shop today",
        "Services and hours are real text"
      ]
    },
    {
      "t": "p",
      "x": "Four or five ticks and your site is in good shape. Two or fewer and it's probably costing you customers."
    }
  ]
},
    zh: {
  "title": "今年小店網站一定要有的 5 件事",
  "seoTitle": "今年小店網站一定要有的 5 件事｜Sonykun Design",
  "description": "溫哥華設計師 20 年經驗整理的檢查表，用手機 15 分鐘就能檢查自己的網站。",
  "blocks": [
    {
      "t": "p",
      "x": "這五件事，拿起手機，大約 15 分鐘就能自己檢查完。我在溫哥華做設計 20 年，每次有老闆跟我說「網站好像沒什麼用」，原因通常就在裡面。"
    },
    {
      "t": "h",
      "x": "一、第一個畫面講清楚你做什麼、在哪裡"
    },
    {
      "t": "p",
      "x": "打開首頁，先不要往下滑。陌生人看得出你賣什麼、在哪一區、下一步要做什麼嗎？「歡迎光臨我們的網站」一題都沒答到。「Kitsilano 染髮剪髮，線上預約」三題都答了。"
    },
    {
      "t": "h",
      "x": "二、這個月測試過的聯絡表單"
    },
    {
      "t": "p",
      "x": "用你私人的 email 填一次自己的表單，然後等。信有收到嗎？有沒有跑進垃圾郵件？客人有收到回覆嗎？"
    },
    {
      "t": "p",
      "x": "表單壞掉是沒有聲音的。密碼改了、網站搬家了、信箱滿了，畫面上還是寫「謝謝您的來信」。看完這篇只想修一件事的話，就修這件。"
    },
    {
      "t": "h",
      "x": "三、價錢，至少要有起價"
    },
    {
      "t": "p",
      "x": "我的價錢全部公開，每個客人都一樣。很多老闆怕寫了價錢會把人嚇跑。確實會少一些人，多半是本來就不會買的。留下來的人，來之前就知道自己付得起。"
    },
    {
      "t": "p",
      "x": "如果每個案子不同，就寫「＿＿元起」，再說明什麼會影響價錢。"
    },
    {
      "t": "h",
      "x": "四、真的店、真的人的照片"
    },
    {
      "t": "p",
      "x": "客人想看的是他等一下要走進去的那扇門，還有會招呼他的那個人。十張白天拍的真實照片，比一張別人店裡的漂亮圖庫照有用。順便檢查一下：照片裡的菜、員工和門面，現在還是這樣嗎？"
    },
    {
      "t": "h",
      "x": "五、Google 和 AI 讀得到的文字"
    },
    {
      "t": "p",
      "x": "現在很多人找牙醫、找麵包店，是直接問 ChatGPT。這些工具要讀網頁上的文字。如果你的服務和營業時間只寫在圖片裡，或要等程式跑完才出現，它們看到的可能是空白頁。"
    },
    {
      "t": "p",
      "x": "這個虧我自己也吃過。今年十二月我才發現，自己網站有好幾頁在瀏覽器上看起來正常，搜尋工具卻幾乎讀不到內文，後來一頁一頁修好。做網站的人都會漏掉，你的更值得查一次。"
    },
    {
      "t": "p",
      "x": "最快的測試：用滑鼠選取你的營業時間和服務項目。選不起來，多半就是圖片。"
    },
    {
      "t": "h",
      "x": "15 分鐘檢查表"
    },
    {
      "t": "ul",
      "items": [
        "第一個畫面有講做什麼、在哪裡、下一步",
        "測試信有收到，也有人回",
        "至少有一個起價",
        "照片跟現在的店一樣",
        "服務和營業時間是真的文字"
      ]
    },
    {
      "t": "p",
      "x": "打四到五個勾，網站狀況不錯。兩個以下，它很可能正在讓你少掉客人。"
    }
  ]
},
  },
];
