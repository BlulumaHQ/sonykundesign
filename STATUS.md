# STATUS — sonykundesign

最後更新：2026-12-24

## 一句話
Sonykun Design 的官方網站：網站設計、設計＋印刷、品牌、託管與電商的接案網站，提供即時報價與免費網站檢查。

## 正式網址
- https://sonykundesign.com

## 目前狀態
上線（Cloudflare Worker `sonykundesign`）。

## 已完成的主要功能
- 英文、繁體中文、簡體中文（`/zh-cn`，由 OpenCC 轉換）。
- 首頁：真實照片 hero slider、比較表、設計＋印刷（MOO 風格網格與寫實 mockup）、作品類型分頁、即時報價、4 個聊天管道、頁尾 QR 列、「Why am I different?」區塊與免費網站檢查表單；hero 以 Hero工廠 H03 重做（2026-12-14）。
- 品牌更新（2026-12-13）：slate + butter yellow（60:30:10）、Unbounded 展示字型。
- 價格：Custom Build（$2,880 起）為第一個網站選項；託管 $20/$200（每月 2 次修改）；免費託管每次修改 $50；額外修改輪 $75；電商 $1,680（含 20 個商品，超出另計）；揭露 Shopify 費用；$99 Website Quick Fix。
- SEO：首頁、服務、價格頁在標題、H1、meta 加關鍵字與城市；FAQPage JSON-LD（來自可見 FAQ）與 LocalBusiness（含 @id、image、areaServed）預先渲染；IndexNow。
- 每一頁的靜態 HTML 都帶完整內文（2026-12-18）：build 時用真正的 React 頁面產生純文字（`src/prerender.tsx` + `scripts/cleanHtml.ts`），不跑 JavaScript 的 AI 爬蟲也讀得到；改頁面文字不用另外維護。
- 表單防機器人（2026-12-24）：三個表單共用 `src/components/Turnstile.tsx`，只檢查送出、不擋網頁爬蟲；免費健檢的網址欄位要像真的網址。可疑的送出不進 n8n（不自動回信），改寄「疑似垃圾」信給 Sony。
- 條款與隱私重寫（固定日期、託管續費、網域所有權、AI 接待員揭露）。
- 頁尾社群連結：Facebook、Instagram、LinkedIn。

## 已知問題 / 未完成
- 各行業網站指南 `/zh/website-guide`（入口頁＋餐廳、美容美髮、地產、診所、裝修，只有中文）做好了，等 Sony 看預覽。目前 noindex、不在 sitemap、沒有任何導覽連過去。內容在 `src/data/websiteGuide.ts`；核准後把 `src/lib/seoRoutes.ts` 的 `GUIDE_LIVE` 改成 true，再自己加導覽／頁尾連結。

## 下一步
- repo 內文件沒有記載下一步。

## 架構與部署
- Vite + React + TypeScript + Tailwind，bun；Cloudflare Worker `sonykundesign`（`worker/index.ts`，`/api/*` 由 Worker 先處理，靜態檔在 `./dist`）。
- 建置 `npm run build`，部署 `npx wrangler deploy`；Secret `RESEND_API_KEY`、`TURNSTILE_SECRET_KEY` 用 `npx wrangler secret put` 設定（不放 repo）。
- 保留 Netlify 設定（`netlify.toml`，轉址不放在 `public/_redirects`，以免 Cloudflare Workers 部署時套用）。
- 部署目錄是 `./dist`，根目錄 md 不會被公開。
- 不改寫已推送的 git 歷史（AGENTS.md）。
