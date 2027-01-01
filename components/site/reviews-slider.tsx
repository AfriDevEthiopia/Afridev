"use client";

import { useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/types";
import { PauseIcon, PlayIcon, StarIcon } from "./icons";

const REST_MS = 5000;

/**
 * Review columns that slide left by one every few seconds, in an endless loop. It is a native
 * scroller, so it can also be swiped. Rests while hovered, touched, focused, off screen or paused,
 * and never moves by itself for visitors who prefer reduced motion.
 */
export function ReviewsSlider({ reviews }: { reviews: Testimonial[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = scroller.current;
    if (!el || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = false;
    let touching = false;
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.4 });
    observer.observe(el);
    const onTouchStart = () => (touching = true);
    const onTouchEnd = () => (touching = false);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", onTouchEnd);

    const timer = window.setInterval(() => {
      if (!visible || touching || document.hidden || el.matches(":hover, :focus-visible")) return;
      const items = el.querySelectorAll<HTMLElement>("li[data-review]");
      const step = items[1].offsetLeft - items[0].offsetLeft;
      const loop = step * reviews.length;
      // On the second copy: jump back to the same review in the first one, which looks identical
      if (el.scrollLeft >= loop - 1) el.scrollTo({ left: el.scrollLeft - loop, behavior: "instant" });
      el.scrollTo({ left: (Math.round(el.scrollLeft / step) + 1) * step, behavior: "smooth" });
    }, REST_MS);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [paused, reviews.length]);

  return (
    <div className="mt-12 sm:mt-14">
      <div
        ref={scroller}
        role="region"
        aria-label="Client reviews"
        tabIndex={0}
        className="relative snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex gap-8 lg:gap-10">
          {/* The hidden second copy lets the row loop */}
          {[...reviews, ...reviews].map((review, index) => (
            <li
              key={index}
              data-review=""
              aria-hidden={index >= reviews.length || undefined}
              className="flex w-full shrink-0 snap-start flex-col border-t border-border pt-6 sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-5rem)/3)]"
            >
              <div className="flex gap-0.5 text-[#14A800]" role="img" aria-label={`Rated ${review.rating} out of 5`}>
                {Array.from({ length: review.rating }, (_, i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground">“{review.quote}”</blockquote>
              <p className="mt-5 text-xs leading-snug text-muted-foreground break-words sm:text-[13px]">
                <span className="text-body">{review.project.replace(/\s+-\s+/g, " – ")}</span>
                <br />
                Upwork client · {review.period}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play reviews" : "Pause reviews"}
        className="-mr-2.5 ml-auto mt-4 flex h-9 w-9 items-center justify-center text-muted-foreground/60 transition-colors hover:text-foreground motion-reduce:hidden"
      >
        {paused ? <PlayIcon className="h-4 w-4" /> : <PauseIcon className="h-4 w-4" />}
      </button>
    </div>
  );
}
