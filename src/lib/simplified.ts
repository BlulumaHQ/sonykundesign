// Simplified Chinese (/zh-cn): the site is written in Traditional Chinese; on /zh-cn pages every
// text node, a few text attributes and the document title are converted to Simplified with OpenCC
// (Taiwan -> Mainland phrasing). Loaded only on /zh-cn so other visitors never download the dictionary.
import { isSimplifiedPage } from "@/lib/locale";

const ATTRS = ["alt", "title", "placeholder", "aria-label", "content"];
const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE", "TEXTAREA"]);
const HAN = /[㐀-鿿]/;

export async function startSimplified() {
  if (!isSimplifiedPage()) return;
  const OpenCC = await import("opencc-js/t2cn");
  const conv = OpenCC.Converter({ from: "twp", to: "cn" });
  const seen = new WeakMap<Node, string>();

  const text = (n: Text) => {
    const v = n.nodeValue;
    if (!v || !HAN.test(v) || seen.get(n) === v) return;
    const out = conv(v);
    seen.set(n, out);
    if (out !== v) n.nodeValue = out;
  };
  const attrs = (el: Element) => {
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (v && HAN.test(v)) {
        const out = conv(v);
        if (out !== v) el.setAttribute(a, out);
      }
    }
  };
  const walk = (root: Node) => {
    if (root.nodeType === Node.TEXT_NODE) return text(root as Text);
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const el = root as Element;
    if (SKIP.has(el.tagName)) return;
    attrs(el);
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: (n) =>
        n.nodeType === Node.ELEMENT_NODE && SKIP.has((n as Element).tagName)
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT,
    });
    for (let n = tw.nextNode(); n; n = tw.nextNode()) {
      if (n.nodeType === Node.TEXT_NODE) text(n as Text);
      else attrs(n as Element);
    }
  };

  const fixTitle = () => {
    if (HAN.test(document.title)) {
      const t = conv(document.title);
      if (t !== document.title) document.title = t;
    }
  };

  walk(document.body);
  document.head.querySelectorAll('meta[name="description"],meta[property^="og:"],meta[name^="twitter:"]').forEach(attrs);
  fixTitle();

  new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === "characterData") text(m.target as Text);
      else if (m.type === "attributes") attrs(m.target as Element);
      else m.addedNodes.forEach(walk);
    }
    fixTitle();
    document.head.querySelectorAll('meta[name="description"]').forEach(attrs);
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRS,
  });
}
