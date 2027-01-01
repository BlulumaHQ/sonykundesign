// Build-time only (scripts/prerenderPlugin.ts loads this through Vite SSR). Never imported by the app.
// Renders the real page components so the static HTML carries exactly the text visitors see.
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/i18n/LanguageContext";
import AnimatedRoutes from "@/components/AnimatedRoutes";
import { seedFeed, type FeedItem } from "@/lib/portfolioFeed";
import { preloadAllPages } from "@/lib/lazyPage";

/** Load every page first: rendering cannot wait for a page file. */
export const ready = () => preloadAllPages();

export function renderRoute(path: string, lang: "en" | "zh", feed?: FeedItem[]) {
  seedFeed(feed);
  const prefix = lang === "zh" ? "/zh" : "";
  return renderToStaticMarkup(
    <QueryClientProvider client={new QueryClient()}>
      <TooltipProvider>
        <LanguageProvider initialLocale={lang}>
          <StaticRouter basename={prefix || undefined} location={path === "/" ? prefix || "/" : prefix + path}>
            <AnimatedRoutes />
          </StaticRouter>
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>,
  );
}
