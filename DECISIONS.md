# DECISIONS — sonykundesign

新的放最上面。格式：`- YYYY-MM-DD：決定內容（為什麼）`。資料來源：wrangler.jsonc、netlify.toml、AGENTS.md 與 git commit 訊息。

- 2027-01-01｜上線檢查有紅燈就不上線：main 檢查過才推到 live 分支，Cloudflare 從 live 部署｜12 月 18 次紅燈有 16 次已上線｜Claude 提出，Sony 同意先修漏洞
- 2026-12-31：Logo 與品牌頁加入 Kaolin（Sony 自己的白卡品牌，三張灰色混凝土場景）。Sony：「畫一些作品牆，放到該放的公司去」。
- 2026-12-31：〈5 件事〉文章封面改用 Sony 本人在工作室的照片（文章用「I」寫，原本的髮廊老闆會被當成作者）。Sony 同意。
- 2026-12-31：新增 /insights 文章區（英／繁／简）和第一篇〈5 things your small business website needs this year〉；入口在頁尾，首頁健檢表單加錨點 #free-website-check。Sony 通過內容和配圖後同意發佈。
- 2026-12-30：Logo 與印刷品不直接放舊檔，一律用最新的灰色混凝土寫實場景重新呈現（真 logo、真版面合成）。原因：舊檔太久。決定：Sony。Elegant Golden（概念稿）先不放。
- 2026-12-30：作品集改成依類型分頁（網站、Logo 與品牌、印刷品、影片、App），`/portfolio` 變總覽，網站清單搬到 `/portfolio/websites`；非網站作品放 `src/data/workTypes.ts`（Sony：「把以前的 branding logo、名片、海報、影片、apps 都要想辦法加進去」）。不連到 bluluma.com；Carrie Travel 名片的個人聯絡資料已抹掉。分支 portfolio-by-type，等 Sony 看過再上線。
- 2026-12-24：Turnstile 改為送出時等驗證完成；需要勾選時提醒訪客先勾。
- 2026-12-24：表單加 Turnstile（只驗證送出，不擋 Google 與 AI 爬蟲）；可疑的送出不自動回信，改寄「疑似垃圾」信給 Sony，避免誤殺真客人。
- 2026-12-23：上線檢查加「爬蟲讀得到正文」：看原始 HTML，不看跑完 JavaScript 的畫面，沒有主標題或正文就是紅燈。（正文本身 12/18 已修好）
- 2026-12-20：`/api/contact` 補回「先送 n8n，失敗才用 Resend 寄信」，搬到 Cloudflare Worker 時漏掉，所以表單沒有進 Leads 表，也沒有自動回覆（分支 bolt-2026-12-20，未上線）。
- 2026-12-20：恢復 `/details`（Mia 電話後的資料表單，轉到 n8n），搬到 Cloudflare 時漏掉；淡灰小字調深、加 apple-touch-icon。
- 2026-12-19：Worker 補上 http→https、www→無 www、舊 WordPress 網址轉址（原本只寫在 netlify.toml，搬到 Cloudflare 後失效）、安全標頭、真正的 404。
- 2026-12-19：加入「每次 deploy 自動檢查」（`.github/site-check`），先只警告不擋上線；價格頁在平板改成價格換行顯示，修掉左右晃動 53px。
- 2026-12-18：靜態 HTML 補上每頁內文，由真正的頁面元件產生，不手寫第二份（避免兩邊內容不一致）；畫面不變，React 載入後取代。index.html 舊價 $349 改 $375。
- 2026-12-18：行業網站指南先以 noindex 上分支，不放客戶作品和外部連結（還沒有客戶書面同意、連結無法驗證）；案例位置改放自己畫的線框示意。Sony 12/13 批准 5 個行業一次做。
- 2026-12-18：聯絡表單會把網址上的 utm_* 一起寄出，看得出詢問從哪一頁來（Claude 決定）。
- 2026-12-14：首頁 hero 改用 Hero工廠 H03 重做，換成真實照片，依裝置調整大小。
- 2026-12-13：品牌更新為 slate + butter yellow（60:30:10），展示字型 Unbounded（PR #4）。
- 2026-12-10：SEO：首頁、服務、價格頁的標題、H1、meta 加關鍵字與城市（EN + ZH）。
- 2026-12-10：加入 FAQPage JSON-LD（來自可見的 FAQ）與預先渲染的 LocalBusiness。
- 2026-12-10：加入 IndexNow key 檔與 `npm run indexnow` 部署後通知腳本。
- 2026-12-10：hero slider 轉場：文案依序顯現、照片 Ken Burns 漂移、視覺淡入（遵守 reduced motion，不影響首次繪製）。
- 2026-12-09：新增 $99 Website Quick Fix（修任何平台上的既有網站）。
- 2026-12-09：首頁加「Why am I different?」區塊與免費網站檢查表單。
- 2026-12-06：合併 sonykun-upgrade：真實照片 hero、比較表、設計＋印刷、作品類型分頁、即時報價、4 個聊天管道、簡體中文 `/zh-cn`。
- 2026-12-06：動態首頁實驗後回到原版面，只保留兩個捲動效果。
- 2026-12-06：頁尾加 Facebook、Instagram、LinkedIn 連結。
- 2026-12-05：價格新增 Custom Build（$2,880 起）作為第一個網站選項。
- 2026-12-05：品牌板改用寫實 ChatGPT mockup。
- 2026-11-19：價格更新：託管 $20/$200（每月 2 次修改）、免費託管每次修改 $50、額外修改輪 $75、電商 $1,680（含 20 個商品，超出另計）、揭露 Shopify 費用。
- 2026-11-19：Terms & Privacy 改寫：固定日期、託管續費、網域所有權、AI 接待員揭露。
- 2026-11-19：加入 `previews` 區塊讓 Cloudflare 分支預覽可建置。

## 早期（日期不明）
- 轉址規則放在 `netlify.toml`，不放 `public/_redirects`，以免 Cloudflare Workers 部署時套用（netlify.toml 註解，沒有日期）。
- 不改寫已推送的 git 歷史（AGENTS.md，沒有日期）。
