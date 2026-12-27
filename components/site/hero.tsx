import type { CSSProperties } from "react";
import { AGENCY_DESCRIPTION, TRACK_RECORD } from "@/lib/site";
import { CountUp } from "./count-up";
import { ArrowRightIcon, StarIcon } from "./icons";
import { IntroVideo } from "./intro-video";

export function Hero() {
  return (
    <header id="top" data-afd-section="hero" className="border-b border-border bg-gradient-to-b from-tint to-background">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-32 sm:px-8 sm:pb-16 sm:pt-40">
        <div className="grid items-center gap-10 md:grid-cols-[1.15fr_1fr] md:gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div>
            <div className="enter flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-[13px]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 font-medium text-emerald-700">
                <StarIcon className="h-3.5 w-3.5" />
                Top Rated on Upwork
              </span>
              <span className="text-muted-foreground">Software agency · Addis Ababa · Founded 2025</span>
            </div>

            <h1 className="enter-solid mt-5 text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground text-balance sm:mt-6 sm:text-5xl sm:leading-[1.04] md:text-5xl lg:text-[3.6rem] lg:leading-[1.02]">
              We build web, mobile and <span className="text-primary sm:whitespace-nowrap">AI products</span> that businesses run on
            </h1>
            <p style={{ "--enter-delay": "120ms" } as CSSProperties} className="enter mt-5 max-w-xl text-base leading-relaxed text-body text-pretty sm:mt-6 sm:text-lg">{AGENCY_DESCRIPTION}</p>

            <div style={{ "--enter-delay": "200ms" } as CSSProperties} className="enter mt-8 flex flex-col items-start gap-4 sm:mt-9 sm:flex-row sm:items-center sm:gap-x-7">
              <a
                href="#contact"
                data-afd-event="cta_click"
                data-afd-prop-cta="contact"
                data-afd-prop-location="hero"
                data-afd-book=""
                className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-primary px-6 text-[15px] font-semibold text-white transition hover:bg-primary-hover active:scale-[0.98] sm:w-auto"
              >
                Book a free call
              </a>
              <a href="#work" data-afd-event="cta_click" data-afd-prop-cta="work" data-afd-prop-location="hero" className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-foreground">
                See our work
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          <div style={{ "--enter-delay": "80ms" } as CSSProperties} className="enter-solid">
            <IntroVideo />
          </div>
        </div>

        <dl style={{ "--enter-delay": "280ms" } as CSSProperties} className="enter mt-12 grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-surface sm:mt-16 md:grid-cols-4">
          {TRACK_RECORD.map((item, index) => (
            <div
              key={item.label}
              className={`flex flex-col-reverse justify-end gap-1 border-border px-3.5 py-4 sm:px-6 sm:py-5 ${
                index % 2 === 0 ? "border-r md:border-r" : ""
              } ${index < 2 ? "border-b md:border-b-0" : ""} ${
                index === 1 ? "md:border-r" : ""
              } ${index === 3 ? "border-r-0" : ""}`}
            >
              <dt className="text-xs text-muted-foreground sm:text-[13px]">{item.label}</dt>
              <dd className="text-xl font-semibold tabular-nums tracking-tight text-foreground sm:text-2xl"><CountUp value={item.value} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
