// Content for /design-subscription (包月設計). Every number below comes from Schedule A of the
// Design Subscription Service Agreement (Sony chose plan set A on 2026-12-19).
// NOT on the page on purpose: Advanced revision rounds and the pause holding fee (not decided yet),
// notice days, payment due days and the request channel (still in brackets in the draft agreement).
type L = { en: string; zh: string };
const l = (en: string, zh: string): L => ({ en, zh });

export const subscription = {
  meta: {
    en: {
      title: "Design Subscription | Sonykun Design",
      description: "Social graphics, posters and ad graphics for one flat monthly fee, in English and Chinese. Three plans from CA$388 a month, 6-month minimum.",
    },
    zh: {
      title: "包月設計｜Sonykun Design",
      description: "社群圖、海報、廣告圖，每月固定費用，中英文都包含。三個方案每月 CA$388 起，最少 6 個月。",
    },
  },
  hero: {
    eyebrow: l("Design subscription", "包月設計"),
    title: l("Design work,\none flat monthly fee.", "每月固定費用，\n設計交給我。"),
    body: l(
      "Social graphics, posters and ad graphics, designed by me, in English and Chinese. Pick a plan, send me requests, get files back. Plans start at CA$388 a month with a 6-month minimum.",
      "社群圖、海報、廣告圖，由我負責設計，中英文都包含。選一個方案，把需求交給我，等著收檔案就好。方案每月 CA$388 起，最少簽 6 個月。",
    ),
    cta: l("Ask about a plan", "詢問方案"),
    cta2: l("See the plans", "看三個方案"),
    side: l("Prices in CAD, GST extra", "加幣計價，GST 另計"),
  },
  plans: {
    title: l("Three plans", "三個方案"),
    month: l("/month", "／月"),
    annualLabel: l("Pay for the year up front", "年繳一次付清"),
    annualNote: l("12 months for the price of 10", "12 個月只收 10 個月"),
    rows: [
      {
        name: "Starter",
        tag: l("Social graphics, posters and ads.", "社群圖、海報和廣告。"),
        price: "$388",
        annual: "$3,880",
        facts: [
          l("Social graphics, posters, ad graphics", "社群圖、海報、廣告圖"),
          l("1 request at a time", "同時處理 1 件"),
          l("3 working days per request", "每件 3 個工作天"),
          l("2 revision rounds per deliverable", "每件 2 輪修改"),
        ],
        not: l("Websites, video, logo, app, custom features, printing", "網站、影片、logo、app、客製功能、印刷"),
      },
      {
        name: "Standard",
        tag: l("Starter, plus 1 page of website content updates each month.", "Starter 全部內容，再加每月 1 頁網站內容更新。"),
        price: "$888",
        annual: "$8,880",
        facts: [
          l("Everything in Starter", "Starter 的全部內容"),
          l("1 page of website content updates per month", "每月 1 頁網站內容更新"),
          l("1 request at a time", "同時處理 1 件"),
          l("2 working days per request", "每件 2 個工作天"),
          l("3 revision rounds per deliverable", "每件 3 輪修改"),
        ],
        not: l("Video, logo, app, custom features, printing", "影片、logo、app、客製功能、印刷"),
      },
      {
        name: "Advanced",
        tag: l("Standard, plus short videos and a quarterly logo adjustment.", "Standard 全部內容，再加短影片和每季 logo 調整。"),
        price: "$1,688",
        annual: "$16,880",
        facts: [
          l("Everything in Standard", "Standard 的全部內容"),
          l("2 short videos per month", "每月 2 支短影片"),
          l("1 logo adjustment per quarter", "每季 1 次 logo 調整"),
          l("2 requests at a time", "同時處理 2 件"),
          l("1–2 working days per request", "每件 1–2 個工作天"),
        ],
        not: l("App, custom features, printing", "app、客製功能、印刷"),
      },
    ],
    notLabel: l("Not included", "不含"),
    turnaround: l(
      "Working days are Monday to Friday, not counting BC statutory holidays, counted from when I have what I need to start. They are targets, not guarantees, and pause while I wait for your feedback or materials. A revision round is one consolidated set of feedback on the same deliverable.",
      "工作天指週一至週五，不含 BC 法定假日，從我拿齊開工所需資料那天開始算。交期是目標，不是保證，等你回饋或補資料的時間不計入。一輪修改是指針對同一件作品，一次合併提出的所有意見。",
    ),
    quoted: l(
      "Anything not listed as included is quoted separately and starts only after you approve the quote in writing. That covers app development, custom software features, printing and print costs, paid stock media or fonts I buy for you, and work for third parties.",
      "沒有列為內含的項目，另外報價，你書面同意報價後才開始。包括 app 開發、客製軟體功能、印刷與印刷費用、我為你加買的付費素材或字體，以及為第三方做的工作。",
    ),
  },
  terms: {
    eyebrow: l("The terms, up front", "條件先講清楚"),
    title: l("What you agree to\nbefore you sign.", "簽約前，\n你要知道的事。"),
    items: [
      {
        h: l("6-month minimum", "最少 6 個月"),
        p: l(
          "Every plan runs at least 6 months, and you pay the monthly fee for all 6. After that it continues month to month, and either of us can end it with written notice.",
          "每個方案最少 6 個月，這 6 個月的月費都要付。之後改為逐月續約，任何一方都可以書面通知終止。",
        ),
      },
      {
        h: l("Leaving early costs 50%", "提前離開，付剩餘月費的 50%"),
        p: l(
          "If you end the agreement during the first 6 months, you pay 50% of the monthly fees for the months that remain. Example: on Standard, leaving after month 2 leaves 4 months, so 4 × CA$888 × 50% = CA$1,776. Work completed up to the end date is paid for as usual. If I end it during the minimum term for any reason other than you breaking the agreement, I refund what you prepaid for the time after it ends.",
          "最少 6 個月內你要提前結束，需支付剩餘月份月費的 50%。例：Standard 做滿 2 個月就離開，剩 4 個月，4 × CA$888 × 50% = CA$1,776。已完成的工作照常結算。如果是我在最低期限內提前終止，而且不是因為你違約，我會退還終止日之後你已預付的費用。",
        ),
      },
      {
        h: l("Yearly: 2 months free", "年繳：送 2 個月"),
        p: l(
          "Pay for 12 months up front and you only pay for 10: Starter CA$3,880, Standard CA$8,880, Advanced CA$16,880. The yearly fee is paid in advance and is not refundable, except when I end the agreement early as described above. The 2 free months only apply when you pay the whole year at once. Paying monthly is always the monthly price.",
          "一次付 12 個月，只收 10 個月：Starter CA$3,880、Standard CA$8,880、Advanced CA$16,880。年費預先付清、不退款，唯一的例外是上面說的由我提前終止合約。送 2 個月只限一次付清整年，按月付一律是月費原價。",
        ),
      },
      {
        h: l("Fees and tax", "費用與稅金"),
        p: l(
          "All prices are in Canadian dollars. GST and any other applicable taxes are extra. The monthly fee is invoiced in advance. The full wording is in the service agreement you sign.",
          "所有價格都是加幣，GST 及其他適用稅金另計。月費預先開發票。完整條文寫在你簽的服務合約裡。",
        ),
      },
    ],
  },
  steps: {
    title: l("How it works", "怎麼運作"),
    items: [
      {
        h: l("Pick a plan", "選方案"),
        p: l(
          "Tell me which plan fits. I send the service agreement, and you and I sign it electronically before any work starts.",
          "告訴我哪個方案適合你。我寄服務合約給你，你和我電子簽署後才開始工作。",
        ),
      },
      {
        h: l("Send requests", "送需求"),
        p: l(
          "Describe what you need and send me your materials. I work through requests in order, 1 at a time on Starter and Standard, 2 at a time on Advanced.",
          "說明你要什麼，把資料給我。我依序處理，Starter 和 Standard 一次做 1 件，Advanced 一次做 2 件。",
        ),
      },
      {
        h: l("Review and revise", "看稿、修改"),
        p: l(
          "I send files within your plan's turnaround. Changing the original brief counts as a new request, and extra rounds beyond the limit in your agreement are quoted separately.",
          "我在你方案的交期內交出檔案。更改原本的需求算新需求，超過合約修改輪數的部分另外報價。",
        ),
      },
    ],
  },
  faq: {
    eyebrow: l("FAQ", "常見問題"),
    title: l("Questions about\nthe plans", "關於方案，\n常被問到的事"),
    items: [
      {
        q: l("Is it unlimited?", "是無限量嗎？"),
        a: l(
          "The plans don't set a number of requests per month. What sets the pace is how many I work on at once: 1 on Starter and Standard, 2 on Advanced. The rest wait in the queue, in order.",
          "方案沒有設定每月件數。決定速度的是我同時處理幾件：Starter 和 Standard 是 1 件，Advanced 是 2 件，其餘依序排隊。",
        ),
      },
      {
        q: l("Do I get both English and Chinese?", "中文和英文都有嗎？"),
        a: l("Yes. Bilingual work is part of every plan, not an extra.", "有。中英雙語是每個方案的一部分，不用另外加錢。"),
      },
      {
        q: l("Who owns the finished work?", "完成的作品歸誰？"),
        a: l(
          "You do, once you've paid everything due for it. I assign the copyright in the final files to you in writing. Drafts, concepts and unused options stay with me, and so do my own tools and templates; if a file includes them, you can use them as part of that file. Stock images and fonts keep their own licences.",
          "付清該作品到期的全部費用後，最終檔案歸你。我會以書面把最終檔案的著作權轉給你。草稿、概念和沒採用的方案留在我這裡，我自己的工具和模板也是；檔案裡若含這些，你可以作為該檔案的一部分使用。圖庫圖片和字體依各自的授權。",
        ),
      },
      {
        q: l("Will you show my work in your portfolio?", "你會把我的作品放進作品集嗎？"),
        a: l(
          "Only after you've published it, and not at all if you tell me in writing before work starts.",
          "只會在你公開發布之後，而且如果你在開工前書面告訴我不要，我就不放。",
        ),
      },
      {
        q: l("Do you promise results?", "你保證成效嗎？"),
        a: l(
          "No. I can't promise sales, traffic or rankings from a design. You check the final files, including spelling and any legal claims in your own ads, before you publish.",
          "不保證。設計無法保證銷售、流量或排名。發布前，你要檢查最終檔案，包括拼字和你自家廣告裡的法律主張。",
        ),
      },
    ],
  },
  form: {
    note: l(
      "Tell me which plan you're looking at and what you'd send me first.",
      "告訴我你在看哪個方案、第一件想交給我的是什麼。這一頁還沒放進主選單，你是提早看到的。",
    ),
  },
} as const;
