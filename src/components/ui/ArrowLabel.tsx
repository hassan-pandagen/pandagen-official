import type { ReactNode } from "react";

// The words of a link or button, then its arrow. The arrow is decoration, so screen readers
// skip it: without this they read the symbol out after every link. `all: unset` keeps both
// pieces looking like the text around them, whatever a stylesheet says about spans.
const plain = { all: "unset" } as const;

export default function ArrowLabel({ children, arrow = "↗" }: { children: ReactNode; arrow?: "↗" | "→" | "↓" }) {
  return <span style={plain}>{children}<span aria-hidden="true" style={plain}>{` ${arrow}`}</span></span>;
}
