interface Props {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  trigger?: "load" | "scroll";
  stagger?: number;
}

/** Page headings. Kept as whole words (never split into letters) so the typeface keeps its own kerning. */
const SplitTextReveal = ({ text, className = "", as: Tag = "h1" }: Props) => (
  <Tag className={`${className} whitespace-pre-line`}>{text}</Tag>
);

export default SplitTextReveal;
