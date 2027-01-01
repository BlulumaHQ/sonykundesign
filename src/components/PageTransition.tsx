import { ReactNode } from "react";

/** Plain wrapper: pages swap at once, with a short CSS fade that never blocks scrolling. */
const PageTransition = ({ children }: { children: ReactNode }) => <div className="page-in">{children}</div>;

export default PageTransition;
