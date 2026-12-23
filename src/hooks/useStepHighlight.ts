"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Highlights each step of a diagram once when it scrolls into view, then rests
 * on the first step. It takes 4.5 seconds in all: motion that starts by itself
 * and runs past five seconds needs a pause button (WCAG 2.2.2).
 */
export function useStepHighlight(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers: number[] = [];
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      for (let i = 1; i <= count; i++) {
        timers.push(window.setTimeout(() => setStep(i % count), (4500 / count) * i));
      }
    }, { threshold: 0.4 });
    observer.observe(element);

    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [count]);

  return [ref, step] as const;
}
