import { BrowserRouter } from "react-router-dom";
import { LazyMotion } from "framer-motion";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { localeFromPath, prefixFor } from "@/lib/locale";

const basename = typeof window !== "undefined" ? prefixFor(localeFromPath(window.location.pathname)) || undefined : undefined;
import AnimatedRoutes from "@/components/AnimatedRoutes";
import GlobalScrollAnimations from "@/components/GlobalScrollAnimations";
import MobileBottomCTA from "@/components/MobileBottomCTA";

const motionFeatures = () => import("@/lib/motionFeatures").then((m) => m.default);

const App = () => (
    <LazyMotion features={motionFeatures}>
      <LanguageProvider>
        <BrowserRouter basename={basename}>
          <AnimatedRoutes />
          <MobileBottomCTA />
          <GlobalScrollAnimations />
        </BrowserRouter>
      </LanguageProvider>
    </LazyMotion>
);

export default App;
