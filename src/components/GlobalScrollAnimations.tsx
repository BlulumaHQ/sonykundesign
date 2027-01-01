import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * One light entrance per heading, once, with an IntersectionObserver.
 * Nothing on this site is tied to the scroll position (no pinning, scrubbing or parallax),
 * so the page always scrolls at the browser's own speed.
 */
const GlobalScrollAnimations = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.remove("rise-wait");
        io.unobserve(e.target);
      }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    const t = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("main [data-reveal], main .heading-section").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.classList.add("rise", "rise-wait");
        io.observe(el);
      });
    }, 60);
    return () => { window.clearTimeout(t); io.disconnect(); };
  }, [pathname]);
  return null;
};

export default GlobalScrollAnimations;
