import type { ReactNode } from "react";
import RestyledShell from "@/components/redesign/RestyledShell";

// 6 Dec 2026: the site menu and footer for /tools pages, the same shell /free-audit uses.
export default function ToolsLayout({ children }: { children: ReactNode }) {
  return <RestyledShell kind="commercial">{children}</RestyledShell>;
}
