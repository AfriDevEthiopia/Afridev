"use client";

import { AnimatePresence, LazyMotion, domAnimation } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useEffect, useState } from "react";
import { EASE, prefersReducedMotion } from "@/lib/motion";
import { LINKS, NAV_ITEMS } from "@/lib/site";
import { CloseIcon, MenuIcon } from "./icons";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The section crossing the upper part of the screen is the current one
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const href = `#${target.id}`;
          if (isIntersecting) setActive(href);
          else setActive((current) => (current === href ? "" : current));
        }
      },
      { rootMargin: "-30% 0px -69% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <nav
        aria-label="Main"
        className={`mx-auto max-w-[71rem] rounded-2xl border backdrop-blur-md transition-shadow ${
          open ? "bg-surface" : "bg-surface/85"
        } ${scrolled || open ? "border-border shadow-md" : "border-border/70 shadow-xs"}`}
      >
        <div className="flex h-14 items-center justify-between pl-3.5 pr-1.5 sm:pl-6 sm:pr-2">
          <a href="#top" className="flex items-center gap-2.5" aria-label="AfriDev home">
            <Image src="/images/icons/Icon-Color.svg" alt="" width={22} height={24} priority />
            <span className="text-[15px] font-semibold tracking-tight text-foreground">AfriDev</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  data-afd-event="nav_click"
                  data-afd-prop-to={item.label}
                  aria-current={active === item.href ? "location" : undefined}
                  className="relative rounded-lg px-3 py-2 text-sm font-medium text-body transition-colors after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-300 after:ease-[var(--ease-calm)] hover:text-foreground aria-[current]:text-foreground aria-[current]:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <a
              href="#contact"
              data-afd-event="cta_click"
              data-afd-prop-cta="hire"
              data-afd-prop-location="nav"
              data-afd-book=""
              className="hidden h-10 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-white transition hover:bg-primary-hover active:scale-[0.98] md:inline-flex"
            >
              Book a call
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative rounded-lg p-2.5 text-foreground md:hidden"
            >
              <MenuIcon className={`h-5 w-5 transition duration-200 ${open ? "rotate-45 opacity-0" : ""}`} />
              <CloseIcon className={`absolute inset-2.5 h-5 w-5 transition duration-200 ${open ? "" : "-rotate-45 opacity-0"}`} />
            </button>
          </div>
        </div>

        <LazyMotion features={domAnimation} strict>
          <AnimatePresence initial={false}>
            {open && (
              <m.div
                id="mobile-menu"
                className="overflow-hidden md:hidden"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: prefersReducedMotion() ? 0 : 0.25, ease: EASE }}
              >
                <div className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto border-t border-border px-2 pb-3 pt-2">
                  <ul>
                    {NAV_ITEMS.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          data-afd-event="nav_click"
                          data-afd-prop-to={item.label}
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-3 text-[15px] font-medium text-foreground hover:bg-tint"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    data-afd-event="cta_click"
                    data-afd-prop-cta="hire"
                    data-afd-prop-location="mobile_nav"
                    data-afd-book=""
                    onClick={() => setOpen(false)}
                    className="mt-2 flex h-11 items-center justify-center rounded-xl bg-primary text-[15px] font-semibold text-white"
                  >
                    Book a call
                  </a>
                  <a
                    href={`mailto:${LINKS.email}`}
                    className="mt-2 block py-2 text-center text-sm text-muted-foreground"
                  >
                    {LINKS.email}
                  </a>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </LazyMotion>
      </nav>
    </div>
  );
}
