import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { CHANNEL_ICON_PATHS } from "@/data/channelIcons";

/** Sony's four direct-message channels. QR codes share one size, grid and centred logo. */
export const CHANNELS = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    color: "#25D366",
    href: "https://wa.me/qr/YOGXLZG2AQS7K1?s=p",
    qr: "/qr/sony-lin-whatsapp-qr.webp",
    note: { en: "Most clients outside Canada", zh: "海外客人最常用" },
  },
  {
    id: "wechat",
    name: "WeChat",
    zh: "微信",
    color: "#07C160",
    href: "https://u.wechat.com/kFluJdtrdaYWLINDF7KB7IU?s=2",
    qr: "/qr/sony-lin-wechat-qr.webp",
    note: { en: "Scan with WeChat to add me", zh: "用微信掃描加我" },
  },
  {
    id: "line",
    name: "LINE",
    color: "#06C755",
    href: "https://line.me/ti/p/Wlc4I7RNgo",
    qr: "/qr/sony-lin-line-qr.webp",
    note: { en: "For clients from Taiwan", zh: "台灣朋友最方便" },
  },
  {
    id: "messenger",
    name: "Messenger",
    color: "#0866FF",
    href: "https://m.me/linsony",
    qr: "/qr/sony-lin-messenger-qr.webp",
    note: { en: "Where I reply fastest", zh: "我回得最快" },
  },
] as const;

type Channel = (typeof CHANNELS)[number];

export const ChannelIcon = ({ id, className = "w-5 h-5" }: { id: Channel["id"]; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d={CHANNEL_ICON_PATHS[id]} />
  </svg>
);

const label = (c: Channel, zh: boolean) => (zh && "zh" in c ? c.zh : c.name);

/**
 * Header "Chat" button: opens a small panel with all four channels.
 * Desktop shows each QR (scan with your phone); mobile shows tap-to-open buttons,
 * and WeChat (which can't be opened by link) reveals its QR to long-press.
 */
export const ChatMenu = ({ compact = false }: { compact?: boolean }) => {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  const [open, setOpen] = useState(false);
  const [showWeChat, setShowWeChat] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={
          compact
            ? "inline-flex items-center gap-1 whitespace-nowrap text-[12px] text-foreground px-1 py-1"
            : `inline-flex items-center gap-2 whitespace-nowrap ${zh ? "text-[13px] tracking-[0.18em]" : "text-[11px] tracking-[0.22em]"} uppercase text-muted-foreground hover:text-foreground transition-colors`
        }
      >
        <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
        {zh ? "聊聊" : "Chat"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={zh ? "用通訊軟體聯絡 Sony" : "Message Sony"}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="fixed md:absolute left-3 right-3 md:left-auto md:right-0 top-[72px] md:top-[calc(100%+14px)] z-[60] md:w-[720px] bg-background border border-border shadow-2xl p-5 md:p-6"
          >
            <div className="flex items-start justify-between mb-5">
              <div>
                <p className="font-display text-lg tracking-tight">{zh ? "直接傳訊息給我" : "Message me directly"}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {zh ? "每則訊息都是我本人回覆。" : "Every message is answered by me, Sony."}
                </p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label={zh ? "關閉" : "Close"} className="p-1 text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Desktop: four QR codes, all the same size */}
            <div className="hidden md:grid grid-cols-4 gap-4">
              {CHANNELS.map((c) => (
                <a key={c.id} href={c.href} target="_blank" rel="noopener noreferrer" className="group text-center">
                  <img src={c.qr} alt={`${label(c, zh)} QR code — Sony Lin`} width={600} height={600} loading="lazy" className="w-full aspect-square border border-border group-hover:border-foreground/40 transition-colors" />
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium" style={{ color: c.color }}>
                    <ChannelIcon id={c.id} className="w-4 h-4" />
                    <span className="text-foreground">{label(c, zh)}</span>
                  </span>
                </a>
              ))}
            </div>

            {/* Mobile: tap to open the app */}
            <div className="md:hidden grid grid-cols-2 gap-2.5">
              {CHANNELS.map((c) =>
                c.id === "wechat" ? (
                  <button key={c.id} type="button" onClick={() => setShowWeChat((s) => !s)} className="flex items-center gap-2.5 border border-border px-3 py-3 text-left text-sm font-medium">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0" style={{ background: c.color }}>
                      <ChannelIcon id={c.id} className="w-[18px] h-[18px]" />
                    </span>
                    {label(c, zh)}
                  </button>
                ) : (
                  <a key={c.id} href={c.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 border border-border px-3 py-3 text-sm font-medium">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0" style={{ background: c.color }}>
                      <ChannelIcon id={c.id} className="w-[18px] h-[18px]" />
                    </span>
                    {label(c, zh)}
                  </a>
                ),
              )}
            </div>
            {showWeChat && (
              <div className="md:hidden mt-4 text-center">
                <img src={CHANNELS[1].qr} alt="WeChat QR code — Sony Lin" width={600} height={600} className="w-48 h-48 mx-auto border border-border" />
                <p className="text-xs text-muted-foreground mt-2">
                  {zh ? "截圖後在微信「掃一掃」選相簿，或長按圖片識別。" : "Screenshot it, then open WeChat Scan and pick it from your photos."}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/** Full-width "message me" block placed before the footer CTA. */
export const ContactChannelsSection = () => {
  const { lang } = useLanguage();
  const zh = lang === "zh";
  return (
    <section className="py-20 md:py-28 border-t border-border">
      <div className="container-wide">
        <div className="grid grid-cols-12 gap-8 mb-12 md:mb-16 items-end">
          <div className="col-span-12 md:col-span-7">
            <span className="eyebrow">{zh ? "直接找我" : "Talk to me"}</span>
            <h2 className="heading-section">{zh ? "用你最習慣的方式，直接找我" : "Message me on the app you already use"}</h2>
          </div>
          <p className="col-span-12 md:col-span-5 text-base text-foreground/70 leading-[1.7]">
            {zh
              ? "沒有客服、沒有轉接。你傳來的每一則訊息，都是我本人看、我本人回。"
              : "No call centre, no hand-offs. Every message you send is read and answered by me."}
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {CHANNELS.map((c) => (
            <a
              key={c.id}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-border hover:border-foreground/40 transition-colors p-4 md:p-6 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <span className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0" style={{ background: c.color }}>
                  <ChannelIcon id={c.id} />
                </span>
                <div>
                  <p className="font-display text-lg leading-tight">{label(c, zh)}</p>
                  <p className="text-xs text-muted-foreground">{c.note[lang]}</p>
                </div>
              </div>
              <img
                src={c.qr}
                alt={`${label(c, zh)} QR code — Sony Lin`}
                width={600}
                height={600}
                loading="lazy"
                className="w-full aspect-square"
              />
              <span className="mt-auto sm:mt-4 text-[12px] uppercase tracking-[0.2em] border-b border-foreground self-start pb-0.5">
                {zh ? (c.id === "wechat" ? "掃描加好友" : "開啟對話") : c.id === "wechat" ? "Scan to add" : "Open chat"}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
