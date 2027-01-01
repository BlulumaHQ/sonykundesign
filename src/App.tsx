import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { localeFromPath, prefixFor } from "@/lib/locale";

const basename = typeof window !== "undefined" ? prefixFor(localeFromPath(window.location.pathname)) || undefined : undefined;
import AnimatedRoutes from "@/components/AnimatedRoutes";
import GlobalScrollAnimations from "@/components/GlobalScrollAnimations";
import MobileBottomCTA from "@/components/MobileBottomCTA";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter basename={basename}>
          <AnimatedRoutes />
          <MobileBottomCTA />
          <GlobalScrollAnimations />
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
