"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Fades in every [data-reveal] element once, as it scrolls into view. Elements are only hidden here,
 * and only while still below the screen, so without JavaScript everything simply stays visible.
 * Items that arrive together are staggered; data-reveal="step" also draws a line above the item.
 */
export function RevealOnScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const timers: number[] = [];
    const hidden = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    const reset = (el: HTMLElement) => {
      delete el.dataset.state;
      el.style.removeProperty("--reveal-delay");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        let delay = 0;
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          // Already scrolled past (a jump down the page): just show it
          const passed = entry.boundingClientRect.bottom < 0;
          if (!entry.isIntersecting && !passed) continue;
          observer.unobserve(el);
          if (passed) {
            reset(el);
            continue;
          }
          el.style.setProperty("--reveal-delay", `${delay}ms`);
          el.dataset.state = "shown";
          // Hand the element back to its own hover transitions once it has arrived
          timers.push(window.setTimeout(() => reset(el), delay + 1800));
          delay += el.dataset.reveal === "step" ? 180 : 70;
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const el of hidden) {
      el.dataset.state = "hidden";
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      hidden.forEach(reset);
    };
  }, []);

  return null;
}
