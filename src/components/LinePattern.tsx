type Props = { variant?: "dark" | "light"; opacity?: number; className?: string };

/** The old full-section line texture used a blend mode that made scrolling heavy; sections are plain colour now. */
const LinePattern = (_: Props) => null;

export default LinePattern;
