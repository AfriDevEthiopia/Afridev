"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LINKS } from "@/lib/site";
import { PlayIcon } from "./icons";

/** Delay before muted autoplay once the slot is in view. */
const AUTOPLAY_DELAY_MS = 420;
const VISIBLE_RATIO = 0.5;

function embedSrc(id: string, { autoplay, mute }: { autoplay: boolean; mute: boolean }) {
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
  });
  if (autoplay) params.set("autoplay", "1");
  if (mute) params.set("mute", "1");
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

/** YouTube promo in the footer Advertisement slot (above the site footer). */
export function FooterAd() {
  const rootRef = useRef<HTMLElement>(null);
  const delayRef = useRef<number | null>(null);
  const id = LINKS.adVideoId;

  const [mode, setMode] = useState<"idle" | "muted" | "sound">("idle");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const clearDelay = () => {
      if (delayRef.current !== null) {
        window.clearTimeout(delayRef.current);
        delayRef.current = null;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        clearDelay();
        if (entry.isIntersecting && entry.intersectionRatio >= VISIBLE_RATIO) {
          delayRef.current = window.setTimeout(() => {
            setMode((current) => (current === "idle" ? "muted" : current));
          }, AUTOPLAY_DELAY_MS);
          return;
        }
        // Unload the iframe off-screen so YouTube stops downloading.
        setMode("idle");
      },
      { threshold: [0, VISIBLE_RATIO, 0.75] },
    );

    observer.observe(root);
    return () => {
      clearDelay();
      observer.disconnect();
    };
  }, []);

  const playing = mode !== "idle";

  return (
    <aside ref={rootRef} aria-label="Advertisement" className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 py-4 sm:px-8 sm:py-5">
        <p className="mb-3 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Advertisement</p>

        <div className="group/ad relative w-full max-w-xl overflow-hidden rounded-xl border border-border bg-foreground shadow-sm">
          <div className="relative aspect-video">
            {playing ? (
              <iframe
                key={mode}
                src={embedSrc(id, { autoplay: true, mute: mode === "muted" })}
                title="AfriDev advertisement"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              <Image
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt="AfriDev advertisement"
                fill
                sizes="(min-width: 640px) 36rem, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover/ad:scale-[1.02]"
              />
            )}

            {mode !== "sound" ? (
              <button
                type="button"
                onClick={() => setMode("sound")}
                aria-label={mode === "muted" ? "Unmute advertisement" : "Play advertisement"}
                className="absolute inset-0 z-10 h-full w-full"
              >
                <span
                  className={`absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 transition-opacity duration-500 ease-out ${
                    mode === "idle" ? "opacity-100" : "opacity-0 group-hover/ad:opacity-30"
                  }`}
                />

                <span
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out ${
                    mode === "idle" ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
                  }`}
                >
                  <span className="relative flex h-14 w-14 items-center justify-center">
                    <span className="absolute inset-0 animate-ping rounded-full bg-primary/30 [animation-duration:2.2s]" />
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform duration-300 ease-out group-hover/ad:scale-105">
                      <PlayIcon className="ml-0.5 h-5 w-5" />
                    </span>
                  </span>
                </span>

                {mode === "muted" ? (
                  <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white backdrop-blur-sm transition-opacity duration-300">
                    Tap for sound
                  </span>
                ) : null}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </aside>
  );
}
