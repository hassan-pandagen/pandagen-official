"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./SlidingActions.module.css";

export default function SlidingActions({ children, className, variant }: {
  children: ReactNode;
  className: string;
  variant: "fill" | "line";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const group = ref.current;
    if (!group) return;
    const [first, second] = Array.from(group.children) as HTMLElement[];
    if (!first || !second) return;
    const observer = new ResizeObserver(() => {
      const aligned = first.offsetTop === second.offsetTop && second.offsetLeft > first.offsetLeft;
      group.toggleAttribute("data-aligned", aligned);
      if (!aligned) return;
      for (const [name, item] of [["first", first], ["second", second]] as const) {
        group.style.setProperty(`--${name}-x`, `${item.offsetLeft}px`);
        group.style.setProperty(`--${name}-w`, `${item.offsetWidth}px`);
        const label = item.querySelector<HTMLElement>(`.${styles.word}`);
        if (label) label.style.setProperty("--label-x", `${item.offsetLeft + label.offsetLeft + item.clientLeft}px`);
      }
    });
    [group, first, second].forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} data-sliding-actions="" className={`${className} ${styles.group} ${styles[variant]}`}>{children}</div>;
}

export function SlidingLabel({ children }: { children: string }) {
  return <span className={styles.word}>{children}<span aria-hidden="true">{children}</span></span>;
}
