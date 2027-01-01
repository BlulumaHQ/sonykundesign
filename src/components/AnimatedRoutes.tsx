import { Routes, Route, useLocation } from "react-router-dom";
import PageTransition from "./PageTransition";
import SiteHead from "./SiteHead";
import { Suspense } from "react";
import { lazyPage } from "@/lib/lazyPage";

// Each page is its own file, so a visitor downloads only the page they open.
const Index = lazyPage(["/"], () => import("@/pages/Index").then((m) => m.default));
const Work = lazyPage(["/portfolio", "/portfolio/:category", "/portfolio/:category/page/:page", "/portfolio/page/:page"], () => import("@/pages/Work").then((m) => m.default));
const LegacyPortfolioRedirect = lazyPage(["/work", "/work/:slug"], () => import("@/pages/Work").then((m) => m.LegacyPortfolioRedirect));
const CaseStudyIndex = lazyPage(["/case-study"], () => import("@/pages/CaseStudyIndex").then((m) => m.default));
const CaseStudy = lazyPage(["/case-study/:slug"], () => import("@/pages/CaseStudy").then((m) => m.default));
const Services = lazyPage(["/services"], () => import("@/pages/Services").then((m) => m.default));
const Contact = lazyPage(["/contact"], () => import("@/pages/Contact").then((m) => m.default));
const Quote = lazyPage(["/quote"], () => import("@/pages/Quote").then((m) => m.default));
const Pricing = lazyPage(["/pricing"], () => import("@/pages/Pricing").then((m) => m.default));
const Craigslist = lazyPage(["/craigslist"], () => import("@/pages/Craigslist").then((m) => m.default));
const Privacy = lazyPage(["/privacy"], () => import("@/pages/Privacy").then((m) => m.default));
const Terms = lazyPage(["/terms"], () => import("@/pages/Terms").then((m) => m.default));
const NotFound = lazyPage(["*"], () => import("@/pages/NotFound").then((m) => m.default));
const ThankYou = lazyPage(["/thank-you"], () => import("@/pages/ThankYou").then((m) => m.default));
const RichmondWebDesign = lazyPage(["/website-design-richmond-bc"], () => import("@/pages/RichmondWebDesign").then((m) => m.default));
const WebsiteGuide = lazyPage(["/website-guide", "/website-guide/:slug"], () => import("@/pages/WebsiteGuide").then((m) => m.default));
const InsightArticle = lazyPage(["/insights/:slug"], () => import("@/pages/Insights").then((m) => m.InsightArticle));
const InsightsIndex = lazyPage(["/insights"], () => import("@/pages/Insights").then((m) => m.InsightsIndex));

const wrap = (el: JSX.Element) => <PageTransition>{el}</PageTransition>;

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <>
    <SiteHead />
      <Suspense fallback={<div className="min-h-screen" />}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={wrap(<Index />)} />
        <Route path="/work" element={<LegacyPortfolioRedirect />} />
        <Route path="/work/:slug" element={<LegacyPortfolioRedirect />} />
        <Route path="/portfolio" element={wrap(<Work />)} />
        <Route path="/portfolio/:category" element={wrap(<Work />)} />
        <Route path="/portfolio/:category/page/:page" element={wrap(<Work />)} />
        <Route path="/portfolio/page/:page" element={wrap(<Work />)} />
        <Route path="/case-study" element={wrap(<CaseStudyIndex />)} />
        <Route path="/case-study/:slug" element={wrap(<CaseStudy />)} />
        <Route path="/services" element={wrap(<Services />)} />
        <Route path="/contact" element={wrap(<Contact />)} />
        <Route path="/quote" element={wrap(<Quote />)} />
        <Route path="/pricing" element={wrap(<Pricing />)} />
        <Route path="/website-design-richmond-bc" element={wrap(<RichmondWebDesign />)} />
        <Route path="/website-guide" element={wrap(<WebsiteGuide />)} />
        <Route path="/website-guide/:slug" element={wrap(<WebsiteGuide />)} />
        <Route path="/insights" element={wrap(<InsightsIndex />)} />
        <Route path="/insights/:slug" element={wrap(<InsightArticle />)} />
        <Route path="/craigslist" element={wrap(<Craigslist />)} />
        <Route path="/privacy" element={wrap(<Privacy />)} />
        <Route path="/terms" element={wrap(<Terms />)} />
        <Route path="/thank-you" element={wrap(<ThankYou />)} />
        <Route path="*" element={wrap(<NotFound />)} />
      </Routes>
      </Suspense>
    </>
  );
};

export default AnimatedRoutes;
