import { Link } from "react-router-dom";
import { ArrowUpRight, Facebook, Instagram, Linkedin } from "lucide-react";

const SOCIAL = [
  { label: "Sonykun Design on Facebook", href: "https://www.facebook.com/472095299527469", Icon: Facebook },
  { label: "Sonykun Design on Instagram", href: "https://www.instagram.com/sonykundesign/", Icon: Instagram },
  { label: "Sony Lin on LinkedIn", href: "https://www.linkedin.com/in/sony-lin-5b498a234/", Icon: Linkedin },
];
import logoWhite from "@/assets/logo-white.png";
import { useLanguage } from "@/i18n/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { CHANNELS, ChannelIcon } from "@/components/ContactChannels";

const Footer = () => {
  const { lang } = useLanguage();
  const isZh = lang === "zh";
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white relative overflow-hidden">
      {/* Top: Oversized contact CTA */}
      <div className="container-wide pt-24 md:pt-32 pb-16 md:pb-20">
        <div className="grid grid-cols-12 gap-8 md:gap-12 items-end">
          <div className="col-span-12 lg:col-span-8">
            <p className="eyebrow !text-white/65 !mb-6">
              <span className="inline-block w-8 h-px bg-[#5B7189] align-middle mr-3" />
              {isZh ? "下一步 · 開始合作" : "Next · Let's collaborate"}
            </p>
            <h2 className="font-display font-medium leading-[0.92] tracking-[-0.035em] text-[clamp(2.5rem,9vw,8rem)]">
              {isZh ? (
                <>有想法嗎？<br /><span className="text-white/65">我們來實現它。</span></>
              ) : (
                <>Have an idea?<br /><span className="text-white/65">Let's build it.</span></>
              )}
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-4 flex lg:justify-end">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-5 border border-white/30 px-7 py-5 text-[11px] uppercase tracking-[0.24em] hover:bg-white hover:text-charcoal transition-colors"
            >
              {isZh ? "索取免費預覽" : "Get a free preview"}
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Message me: four QR codes, all the same size, big enough to scan from a screen */}
      <div className="border-t border-white/10">
        <div className="container-wide py-14 md:py-16 grid grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="col-span-12 lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/65 mb-4">{isZh ? "直接找我" : "Talk to me"}</p>
            <p className="font-display text-2xl md:text-3xl tracking-tight leading-tight">
              {isZh ? "用你習慣的通訊軟體，直接傳訊息給我。" : "Message me on the app you already use."}
            </p>
            <p className="mt-3 text-sm text-white/65">{isZh ? "手機掃描，或直接點擊開啟。每則訊息都是我本人回覆。" : "Scan with your phone or tap to open. Every message is answered by me."}</p>
          </div>
          <div className="col-span-12 lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
            {CHANNELS.map((c) => (
              <a key={c.id} href={c.href} target="_blank" rel="noopener noreferrer" className="group">
                <span className="block bg-white p-2.5 transition-transform group-hover:-translate-y-1">
                  <img src={c.qr} alt={`${c.name} QR code — Sony Lin`} width={600} height={600} loading="lazy" className="w-full aspect-square [image-rendering:pixelated]" />
                </span>
                <span className="mt-3 flex items-center gap-2 text-sm text-white/80 group-hover:text-white transition">
                  <span className="w-6 h-6 rounded-md flex items-center justify-center text-white" style={{ background: c.color }}>
                    <ChannelIcon id={c.id} className="w-3.5 h-3.5" />
                  </span>
                  {isZh && "zh" in c ? c.zh : c.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Middle: directory grid */}
      <div className="border-t border-white/10">
        <div className="container-wide py-16 md:py-20">
          <div className="grid grid-cols-12 gap-10 md:gap-12">
            {/* Brand column */}
            <div className="col-span-12 lg:col-span-6">
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/65 mb-6">
                {isZh ? "Sonykun Design 工作室" : "Sonykun Design Studio"}
              </p>
              <p className="text-white/75 text-base leading-[1.75] max-w-sm mb-8">
                {isZh
                  ? "溫哥華的網站與品牌設計工作室。自 2005 年起，每個設計都由 Sony 本人主導、親自定稿。"
                  : "A Vancouver web and brand studio. Since 2005, every design has been directed and signed off by Sony himself."}
              </p>
              <div className="flex flex-col gap-2.5 text-sm">
                <a href="mailto:support@sonykundesign.com" className="text-white/85 hover:text-white transition">support@sonykundesign.com</a>
                <a href="tel:6042621168" className="text-white/85 hover:text-white transition">(604) 262-1168</a>
                <span className="text-white/65">Vancouver, BC · Canada</span>
              </div>
              <div className="mt-8 flex items-center gap-2.5">
                {SOCIAL.map(({ label, href, Icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/20 text-white/75 hover:bg-white hover:text-charcoal hover:border-white transition-colors"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="col-span-6 lg:col-span-3">
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/65 mb-5">{isZh ? "工作室" : "Studio"}</p>
              <ul className="space-y-3 text-sm">
                <li><Link to="/portfolio" className="text-white/80 hover:text-white transition">{t(translations.nav.workPortfolio, lang)}</Link></li>
                <li><Link to="/case-study" className="text-white/80 hover:text-white transition">{t(translations.nav.workCaseStudy, lang)}</Link></li>
                <li><Link to="/pricing" className="text-white/80 hover:text-white transition">{t(translations.nav.pricing, lang)}</Link></li>
                <li><Link to="/quote" className="text-white/80 hover:text-white transition">{isZh ? "即時報價" : "Instant quote"}</Link></li>
                <li><Link to="/insights" className="text-white/80 hover:text-white transition">{isZh ? "文章" : "Insights"}</Link></li>
                <li><Link to="/contact" className="text-white/80 hover:text-white transition">{t(translations.nav.contact, lang)}</Link></li>
              </ul>
            </div>

            <div className="col-span-6 lg:col-span-3">
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/65 mb-5">{isZh ? "服務" : "Services"}</p>
              <ul className="space-y-3 text-sm">
                <li><Link to="/services" className="text-white/80 hover:text-white transition">{isZh ? "網站設計" : "Web design"}</Link></li>
                <li><Link to="/portfolio/restaurant-food-beverage" className="text-white/80 hover:text-white transition">{isZh ? "餐廳網站設計" : "Restaurant websites"}</Link></li>
                <li><Link to="/services" className="text-white/80 hover:text-white transition">{isZh ? "Logo 與品牌" : "Logo & branding"}</Link></li>
                <li><Link to="/quote" className="text-white/80 hover:text-white transition">{isZh ? "設計 + 印刷" : "Design + print"}</Link></li>
                <li><Link to="/quote" className="text-white/80 hover:text-white transition">{isZh ? "名片與周邊商品" : "Cards & merch"}</Link></li>
                <li><Link to="/pricing" className="text-white/80 hover:text-white transition">{isZh ? "主機代管" : "Hosting"}</Link></li>
                <li><Link to="/website-design-richmond-bc" className="text-white/80 hover:text-white transition">{isZh ? "列治文網站設計" : "Web design Richmond BC"}</Link></li>
                {isZh && <li><Link to="/website-guide" className="text-white/80 hover:text-white transition">各行業網站指南</Link></li>}
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom: refined signature bar */}
      <div className="border-t border-white/10">
        <div className="container-wide py-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <Link to="/" aria-label="Sonykun Design" className="shrink-0">
            <img src={logoWhite} alt="Sonykun Design" className="h-14 md:h-16 w-auto opacity-90" draggable={false} />
          </Link>
          <p className="font-display text-lg md:text-xl tracking-tight text-white/70 md:text-center">
            {isZh ? "工具人人都有，眼光只有一個。" : "Everyone has the tools. Taste is the difference."}
          </p>
          <div className="flex flex-col md:items-end gap-2 text-[10px] uppercase tracking-[0.24em] text-white/65">
            <div className="flex items-center gap-5">
              <Link to="/privacy" className="hover:text-white transition">{t(translations.nav.privacy, lang)}</Link>
              <span className="text-white/20">/</span>
              <Link to="/terms" className="hover:text-white transition">{t(translations.nav.terms, lang)}</Link>
            </div>
            <span>© {year} Sonykun Design</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
