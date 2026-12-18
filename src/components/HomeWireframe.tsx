import type { ReactNode } from "react";
import type { GuideSlug } from "@/data/websiteGuide";

/**
 * 自己畫的首頁線框示意（手機畫面）。不是任何真實網站的截圖。
 * 編號對應 websiteGuide.ts 裡 wireNotes 的順序。
 */
const INK = "#2C3A4B";
const SLATE = "#5A7088";
const MID = "#C3CCD6";
const PALE = "#E6EAEE";
const CTA = "#FFD449";
const W = 300;

const Photo = ({ x, y, w, h, fill = MID }: { x: number; y: number; w: number; h: number; fill?: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={fill} />
    <path d={`M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}`} stroke="#fff" strokeOpacity={0.55} />
  </g>
);
const Line = ({ x, y, w, h = 6, fill = MID }: { x: number; y: number; w: number; h?: number; fill?: string }) => (
  <rect x={x} y={y} width={w} height={h} fill={fill} />
);
const T = ({ x, y, children, size = 12, fill = INK, anchor = "start", bold = true }: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: "start" | "middle" | "end"; bold?: boolean }) => (
  <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={bold ? 700 : 500}>
    {children}
  </text>
);
const Btn = ({ x, y, w, h = 34, label, kind = "cta" }: { x: number; y: number; w: number; h?: number; label: string; kind?: "cta" | "line" | "ink" }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={kind === "cta" ? CTA : kind === "ink" ? INK : "#fff"} stroke={INK} strokeWidth={kind === "line" ? 1.5 : 0} />
    <T x={x + w / 2} y={y + h / 2 + 4.5} anchor="middle" fill={kind === "ink" ? "#fff" : "#111"}>{label}</T>
  </g>
);
const Mark = ({ n, x, y }: { n: number; x: number; y: number }) => (
  <g>
    <circle cx={x} cy={y} r={11} fill={INK} stroke="#fff" strokeWidth={2} />
    <text x={x} y={y + 4.2} fontSize={12} fontWeight={700} fill="#fff" textAnchor="middle">{n}</text>
  </g>
);

const FRAMES: Record<GuideSlug, { h: number; body: ReactNode; marks: [number, number][] }> = {
  restaurant: {
    h: 606,
    marks: [[282, 24], [282, 70], [282, 247], [282, 296], [282, 440], [282, 579]],
    body: (
      <>
        <Line x={16} y={18} w={78} h={12} fill={INK} />
        <T x={258} y={29} anchor="end">中 / EN</T>
        <rect y={46} width={W} height={172} fill={MID} />
        <circle cx={150} cy={120} r={54} fill="#fff" />
        <circle cx={150} cy={120} r={40} fill={PALE} stroke={MID} />
        <path d="M126 112q12-16 24 0t24 0M126 130q12-16 24 0t24 0" fill="none" stroke={SLATE} strokeWidth={5} />
        <path d="M222 66L214 178M234 68L226 180" stroke={SLATE} strokeWidth={4} />
        <rect x={16} y={188} width={118} height={22} fill={INK} />
        <T x={75} y={203.5} anchor="middle" fill="#fff">今天開到 10:00</T>
        <Btn x={16} y={230} w={128} label="看菜單" />
        <Btn x={152} y={230} w={112} label="訂位" kind="line" />
        <T x={16} y={300} size={14}>招牌菜</T>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Photo x={16 + i * 92} y={314} w={84} h={72} />
            <Line x={16 + i * 92} y={394} w={58} />
            <Line x={16 + i * 92} y={406} w={30} fill={SLATE} />
          </g>
        ))}
        <rect x={16} y={436} width={150} height={92} fill={PALE} />
        <path d="M16 486L70 460L112 500L166 472M84 436L96 528" stroke="#fff" strokeWidth={6} fill="none" />
        <circle cx={98} cy={480} r={8} fill={SLATE} />
        <T x={178} y={452}>地址、停車</T>
        <Line x={178} y={464} w={88} />
        <Line x={178} y={477} w={70} />
        <T x={178} y={506}>公休日</T>
        <Line x={178} y={516} w={56} />
        <rect y={552} width={W} height={54} fill="#fff" stroke={MID} />
        <Btn x={16} y={562} w={150} label="外帶點餐" kind="ink" />
        <Btn x={174} y={562} w={88} label="打電話" kind="line" />
      </>
    ),
  },
  beauty: {
    h: 692,
    marks: [[282, 40], [282, 263], [282, 310], [282, 452], [282, 548], [282, 661]],
    body: (
      <>
        <rect width={W} height={250} fill={MID} />
        <path d="M78 250c0-56 24-66 54-76v-26h40v26c30 10 54 20 54 76z" fill={SLATE} />
        <path d="M104 160c-10-78 14-118 50-118s58 40 46 118c-12 6-82 6-96 0z" fill={INK} />
        <path d="M126 104c10-4 26-12 34-26c4 14 12 22 20 26c0 34-10 56-27 56s-27-22-27-56z" fill={PALE} />
        <Line x={16} y={18} w={64} h={12} fill={INK} />
        <T x={16} y={212} size={17} fill="#fff">短髮與漂染</T>
        <T x={16} y={231} fill="#fff">列治文</T>
        <Btn x={16} y={244} w={248} h={38} label="選人、選時間，直接預約" />
        <T x={16} y={314} size={14}>熱門服務</T>
        {["剪髮", "染髮", "燙髮", "護髮"].map((s, i) => (
          <g key={s}>
            <T x={16} y={342 + i * 26} bold={false}>{s}</T>
            <path d={`M48 ${339 + i * 26}H140`} stroke={MID} strokeDasharray="2 4" />
            <T x={268} y={342 + i * 26} anchor="end" bold={false} fill={SLATE}>$XX 起 · 約 XX 分</T>
          </g>
        ))}
        <T x={16} y={457} size={14}>選設計師</T>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <circle cx={42 + i * 64} cy={494} r={24} fill={i % 2 ? PALE : MID} />
            <circle cx={42 + i * 64} cy={487} r={8} fill={SLATE} />
            <path d={`M${28 + i * 64} 512q14-24 28 0q-14 8-28 0`} fill={SLATE} />
            <Line x={24 + i * 64} y={525} w={36} />
          </g>
        ))}
        {["短髮", "漂染", "細軟髮"].map((s, i) => (
          <g key={s}>
            <Photo x={16 + i * 92} y={552} w={84} h={80} fill={i === 1 ? SLATE : MID} />
            <rect x={16 + i * 92} y={612} width={84} height={20} fill="#fff" fillOpacity={0.92} />
            <T x={58 + i * 92} y={626.5} anchor="middle">{s}</T>
          </g>
        ))}
        <T x={16} y={665}>地點、付款、取消規定</T>
        <Line x={16} y={674} w={190} />
      </>
    ),
  },
  realtor: {
    h: 640,
    marks: [[282, 26], [282, 120], [282, 215], [282, 270], [282, 408], [282, 572]],
    body: (
      <>
        <rect width={W} height={180} fill={PALE} />
        <path d="M14 180c0-46 22-54 42-60h32c20 6 42 14 42 60z" fill={INK} />
        <path d="M58 118l14 24l14-24z" fill="#fff" />
        <ellipse cx={72} cy={84} rx={25} ry={32} fill={SLATE} />
        <path d="M46 82c-4-38 14-44 28-44s28 8 24 44c-6-20-16-24-26-24s-20 6-26 24z" fill={INK} />
        <T x={142} y={62} size={18}>你的名字</T>
        <T x={142} y={82} bold={false} fill={SLATE}>地產經紀</T>
        <Line x={142} y={96} w={104} />
        <rect x={138} y={118} width={134} height={46} fill="#fff" stroke={INK} strokeWidth={1.5} />
        <T x={148} y={137} size={11} fill={SLATE} bold={false}>經紀公司名稱</T>
        <T x={148} y={155}>BROKERAGE</T>
        <Btn x={16} y={194} w={122} h={42} label="我要買房" />
        <Btn x={146} y={194} w={120} h={42} label="我要賣房" kind="ink" />
        <T x={16} y={274} size={14}>我熟的區域</T>
        {["本拿比", "列治文"].map((s, i) => (
          <g key={s}>
            <rect x={16 + i * 138} y={288} width={130} height={84} fill={i ? MID : PALE} />
            <path d={i ? "M154 336h130M190 288v84M236 288v84" : "M16 320h130M60 288v84M16 352l130-30"} stroke="#fff" strokeWidth={4} />
            <T x={26 + i * 138} y={362}>{s}</T>
          </g>
        ))}
        <T x={16} y={412} size={14}>我代理的房源</T>
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x={16 + i * 138} y={426} width={130} height={100} fill="#fff" stroke={MID} />
            <rect x={16 + i * 138} y={426} width={130} height={62} fill={MID} />
            <path d={`M${48 + i * 138} 488v-24l33-22l33 22v24z`} fill="#fff" />
            <rect x={74 + i * 138} y={470} width={14} height={18} fill={SLATE} />
            <Line x={26 + i * 138} y={498} w={72} />
            <Line x={26 + i * 138} y={511} w={48} fill={SLATE} />
          </g>
        ))}
        <rect y={546} width={W} height={94} fill={INK} />
        <T x={16} y={572} size={14} fill="#fff">電話、微信、短表單</T>
        <Line x={16} y={583} w={160} fill={SLATE} />
        <Btn x={16} y={598} w={88} h={30} label="聯絡我" />
        <T x={116} y={617} size={11} fill="#fff" bold={false}>經紀公司名稱 BROKERAGE</T>
      </>
    ),
  },
  clinic: {
    h: 716,
    marks: [[282, 17], [282, 62], [282, 247], [282, 300], [282, 438], [282, 566], [282, 674]],
    body: (
      <>
        <rect width={W} height={34} fill={INK} />
        <T x={16} y={21.5} fill="#fff">目前接受新病人</T>
        <rect y={34} width={W} height={126} fill={PALE} />
        <rect y={138} width={W} height={22} fill={MID} />
        <rect x={34} y={96} width={140} height={46} fill={SLATE} />
        <rect x={28} y={90} width={152} height={8} fill={INK} />
        <circle cx={104} cy={62} r={11} fill={INK} />
        <path d="M84 90c0-12 8-16 20-16s20 4 20 16z" fill={INK} />
        <rect x={204} y={56} width={48} height={82} fill="#fff" />
        <path d="M228 78v24M216 90h24" stroke={SLATE} strokeWidth={6} />
        <T x={16} y={184} size={16}>看哪些問題、在哪一區</T>
        <Line x={16} y={196} w={212} />
        <Line x={16} y={209} w={150} />
        <Btn x={16} y={228} w={124} h={38} label="網上預約" />
        <Btn x={148} y={228} w={116} h={38} label="打電話" kind="line" />
        <T x={16} y={304} size={14}>服務項目</T>
        {["牙痛", "洗牙", "兒童", "檢查"].map((s, i) => (
          <g key={s}>
            <rect x={16 + (i % 2) * 138} y={318 + Math.floor(i / 2) * 44} width={130} height={36} fill="#fff" stroke={MID} />
            <T x={28 + (i % 2) * 138} y={340.5 + Math.floor(i / 2) * 44}>{s}</T>
            <Line x={64 + (i % 2) * 138} y={334 + Math.floor(i / 2) * 44} w={66} h={5} fill={PALE} />
          </g>
        ))}
        <T x={16} y={442} size={14}>醫師和語言</T>
        {["國語、英語", "粵語、英語"].map((s, i) => (
          <g key={s}>
            <rect x={16 + i * 138} y={456} width={130} height={72} fill={PALE} />
            <circle cx={40 + i * 138} cy={482} r={14} fill={SLATE} />
            <Line x={62 + i * 138} y={474} w={64} fill={INK} />
            <Line x={62 + i * 138} y={487} w={46} />
            <T x={26 + i * 138} y={518} size={11}>{s}</T>
          </g>
        ))}
        <T x={16} y={570} size={14}>第一次來</T>
        <path d="M44 604H234" stroke={MID} strokeWidth={2} />
        {["預約", "填表", "到診"].map((s, i) => (
          <g key={s}>
            <circle cx={44 + i * 95} cy={604} r={9} fill="#fff" stroke={SLATE} strokeWidth={3} />
            <T x={44 + i * 95} y={631} anchor="middle">{s}</T>
          </g>
        ))}
        <rect x={16} y={650} width={248} height={48} fill="#fff" stroke={INK} strokeWidth={1.5} />
        <T x={28} y={671}>緊急情況請打 911</T>
        <Line x={28} y={681} w={170} h={5} />
      </>
    ),
  },
  renovation: {
    h: 690,
    marks: [[282, 20], [282, 237], [282, 287], [282, 334], [282, 452], [282, 608]],
    body: (
      <>
        <rect width={150} height={180} fill={MID} />
        <path d="M0 140H150M20 140V96H62V140M78 60L120 66L116 104L76 98Z" fill="none" stroke={SLATE} strokeWidth={3} />
        <path d="M30 24l18 20l-10 16l20 18" fill="none" stroke={SLATE} strokeWidth={2} />
        <rect x={150} width={150} height={180} fill={PALE} />
        <rect x={164} y={108} width={122} height={10} fill={INK} />
        <rect x={168} y={118} width={114} height={44} fill="#fff" stroke={MID} />
        <path d="M206 118v44M244 118v44" stroke={MID} />
        <rect x={168} y={46} width={50} height={36} fill="#fff" stroke={MID} />
        <rect x={222} y={46} width={42} height={36} fill="#fff" stroke={MID} />
        <path d="M150 0V180" stroke="#fff" strokeWidth={4} />
        <rect x={10} y={150} width={46} height={22} fill="#fff" />
        <T x={33} y={165.5} anchor="middle">之前</T>
        <rect x={244} y={150} width={46} height={22} fill={INK} />
        <T x={267} y={165.5} anchor="middle" fill="#fff">之後</T>
        <T x={16} y={206}>接案城市：本拿比、高貴林</T>
        <Btn x={16} y={218} w={248} h={38} label="傳照片報價" />
        <rect y={270} width={W} height={34} fill={INK} />
        {["WorkSafeBC", "保險", "執照", "保固"].map((s, i) => (
          <T key={s} x={[16, 112, 160, 208][i]} y={291.5} fill="#fff">{s}</T>
        ))}
        <T x={16} y={338} size={14}>工程類型</T>
        {["廚房", "浴室", "地下室"].map((s, i) => (
          <g key={s}>
            <rect x={16 + i * 92} y={352} width={84} height={64} fill={PALE} />
            <T x={58 + i * 92} y={407} anchor="middle">{s}</T>
            <path d={["M40 388v-18h36v18M36 370h44", "M132 372h36v6q0 8-8 8h-20q-8 0-8-8zM138 372v-10h7", "M222 388h10v-7h10v-7h10v-7h10"][i]} fill="none" stroke={SLATE} strokeWidth={3} />
          </g>
        ))}
        <T x={16} y={456} size={14}>完工案例</T>
        <Photo x={16} y={470} w={130} h={94} />
        <T x={158} y={486}>本拿比 · 舊屋</T>
        <T x={158} y={506} bold={false} fill={SLATE}>廚房連地板</T>
        <T x={158} y={526} bold={false} fill={SLATE}>工期 X 週</T>
        <Line x={158} y={540} w={92} />
        <Line x={158} y={553} w={64} />
        <T x={16} y={612} size={14}>施工流程</T>
        <path d="M34 642H246" stroke={MID} strokeWidth={2} />
        {["看現場", "報價", "施工", "交屋"].map((s, i) => (
          <g key={s}>
            <rect x={26 + i * 70} y={634} width={16} height={16} fill={i % 2 ? CTA : "#fff"} stroke={INK} strokeWidth={2} />
            <T x={34 + i * 70} y={670} anchor="middle">{s}</T>
          </g>
        ))}
      </>
    ),
  },
};

/** 入口頁小圖：切在按鈕下方，同一排高度一致。 */
const CROP: Record<GuideSlug, number> = { restaurant: 284, beauty: 284, realtor: 268, clinic: 268, renovation: 268 };

const HomeWireframe = ({ slug, name, crop, className = "" }: { slug: GuideSlug; name: string; crop?: boolean; className?: string }) => {
  const f = FRAMES[slug];
  return (
    <svg
      viewBox={`0 0 ${W} ${crop ? CROP[slug] : f.h}`}
      className={`block w-full h-auto bg-white ${className}`}
      {...(crop ? { "aria-hidden": true } : { role: "img", "aria-label": `${name}網站首頁的手機排版示意圖，編號說明在旁邊的清單` })}
      style={{ fontFamily: "'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif", letterSpacing: 0 }}
    >
      {f.body}
      {crop && slug === "realtor" && <rect y={246} width={W} height={30} fill="#fff" />}
      {!crop && f.marks.map(([x, y], i) => <Mark key={i} n={i + 1} x={x} y={y} />)}
    </svg>
  );
};

export default HomeWireframe;
