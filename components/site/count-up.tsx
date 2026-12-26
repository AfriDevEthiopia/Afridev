"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const DURATION_MS = 1100;

/** Counts a figure such as "16" or "100%" up once when it is first seen. Other text is shown as it is. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [, digits, suffix] = /^(\d+)(\D*)$/.exec(value) ?? [];

  useEffect(() => {
    const el = ref.current;
    if (!el || !digits || prefersReducedMotion()) return;
    // The page took long to start and the visitor has already read the number: leave it alone
    if (el.getBoundingClientRect().top < window.innerHeight && performance.now() > 2500) return;

    const target = Number(digits);
    let frame = 0;
    const show = (n: number) => (el.textContent = `${n}${suffix}`);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start = 0;
      const tick = (now: number) => {
        start ||= now;
        const p = Math.min((now - start) / DURATION_MS, 1);
        show(Math.round(target * (1 - (1 - p) ** 3)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    show(0);
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      show(target);
    };
  }, [digits, suffix]);

  if (!digits) return value;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
    </>
  );
}
