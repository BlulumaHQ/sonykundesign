import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BRANDS } from "@/data/workTypes";
import { useLanguage } from "@/i18n/LanguageContext";

/** Four identities side by side. Order = the picture each tile opens on, so the row reads white, gold, dark, teal. */
const TILES = [
  { slug: "kaolin", start: 0 },
  { slug: "gbao", start: 2 },
  { slug: "btn", start: 1 },
  { slug: "accuqi", start: 0 },
].map((t) => ({ ...BRANDS.find((b) => b.slug === t.slug)!, start: t.start }));

const STEP_MS = 2600;
const small = (src: string) => src.replace(/\.webp$/, "-sm.webp");
/** Phones show two tiles per row, desktops four: a 560px copy is enough for most screens. */
const pic = (src: string) => ({ src: small(src), srcSet: `${small(src)} 560w, ${src} 960w`, sizes: "(max-width: 767px) 50vw, 25vw" });

/**
 * The hero: one tile at a time wipes to its next picture. The page itself never moves,
 * and the timer stops when the wall is off screen, hovered, or reduced motion is on.
 */
const WorkWall = () => {
  const { lang } = useLanguage();
  const [shown, setShown] = useState(TILES.map((t) => t.start));
  const [prev, setPrev] = useState(shown);
  const turn = useRef(0);
  const hold = useRef(false);
  const wall = useRef<HTMLUListElement>(null);

  const advance = (i: number) =>
    setShown((s) => {
      setPrev(s);
      return s.map((n, k) => (k === i ? (n + 1) % TILES[i].images.length : n));
    });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The pictures behind the first four wait until the page is ready, so they never slow the first screen.
    const warm = window.setTimeout(() => TILES.forEach((t) => t.images.forEach((src) => {
      const im = new Image(); const p = pic(src); im.sizes = p.sizes; im.srcset = p.srcSet;
    })), 1800);
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (wall.current) io.observe(wall.current);
    const order = [1, 2, 0, 3];
    const id = window.setInterval(() => {
      if (!visible || hold.current || document.hidden) return;
      advance(order[turn.current++ % order.length]);
    }, STEP_MS);
    return () => { window.clearTimeout(warm); window.clearInterval(id); io.disconnect(); };
  }, []);

  return (
    <ul ref={wall} className="wall" onMouseEnter={() => { hold.current = true; }} onMouseLeave={() => { hold.current = false; }}>
      {TILES.map((t, i) => (
        <li key={t.slug} style={{ ["--i" as string]: i }}>
          <Link to={`/portfolio/branding#${t.slug}`} onMouseEnter={() => advance(i)}>
            <span className="wall-pic">
              <img {...pic(t.images[prev[i]])} alt="" width={960} height={1200} />
              <img key={shown[i]} className="wall-new" {...pic(t.images[shown[i]])} {...(i < 2 ? { fetchpriority: "high" } : {})} alt={`${t.name}: ${t.what[lang]}`} width={960} height={1200} />
            </span>
            <span className="wall-name"><b>{t.name}</b><span>{t.what[lang]}</span></span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default WorkWall;
