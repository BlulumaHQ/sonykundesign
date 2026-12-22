import { Link, useLocation } from "react-router-dom";
import { Phone, ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { GUIDE_BASE, guideBySlug, guideContactLink } from "@/data/websiteGuide";

/**
 * Sticky bottom CTA bar (mobile only).
 * Primary: Get a free quote → /contact
 * Secondary: Call now → tel:
 */
const MobileBottomCTA = () => {
  const { lang } = useLanguage();
  const isZh = lang === "zh";
  const { pathname } = useLocation();

  // Hide on the contact page itself to avoid duplicating the form CTA.
  if (pathname.startsWith("/contact") || pathname.startsWith("/quote") || pathname.startsWith("/thank-you")) {
    return null;
  }

  // Industry guide pages keep one path: the free 15-minute look, tagged with the industry.
  const onGuide = isZh && (pathname === GUIDE_BASE || pathname.startsWith(`${GUIDE_BASE}/`));
  const guideCampaign = guideBySlug(pathname.slice(GUIDE_BASE.length + 1).replace(/\/+$/, ""))?.slug ?? "hub";

  return (
    <div
      className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-background/95 backdrop-blur-md border-t border-border"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      role="region"
      aria-label={isZh ? "聯絡操作" : "Contact actions"}
    >
      <div className="flex items-stretch gap-2 px-3 py-2.5">
        <a
          href="tel:6042621168"
          className="flex-1 flex items-center justify-center gap-2 rounded-full border border-border bg-background text-foreground text-sm font-medium px-4 py-3 active:scale-[0.98] transition-transform"
        >
          <Phone className="w-4 h-4" strokeWidth={2} />
          <span>{isZh ? "致電" : "Call"}</span>
        </a>
        <Link
          to={onGuide ? guideContactLink(guideCampaign, "sticky") : "/quote"}
          className="flex-[1.4] flex items-center justify-center gap-2 rounded-full bg-cta text-cta-foreground text-sm font-semibold px-5 py-3 shadow-md hover:bg-primary-hover active:scale-[0.98] transition-all"
        >
          <span>{onGuide ? "免費看 15 分鐘" : isZh ? "即時報價" : "Instant Quote"}</span>
          <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
        </Link>
      </div>
    </div>
  );
};

export default MobileBottomCTA;
