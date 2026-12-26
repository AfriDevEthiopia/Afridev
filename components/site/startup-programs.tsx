import type { CSSProperties } from "react";
import Image from "next/image";

const PROGRAMS = [
  { name: "NVIDIA", program: ["Inception", "Program"], src: "/images/partners/nvidia.svg", width: 115, height: 22 },
  { name: "AWS", program: ["Startup", "Programs"], src: "/images/partners/aws.svg", width: 47, height: 28 },
  { name: "Anthropic", program: ["Claude for", "Startups"], src: "/images/partners/anthropic.svg", width: 124, height: 14 },
];

export function StartupPrograms() {
  return (
    <section aria-label="Startup programs supporting AfriDev" className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-6 px-5 py-8 sm:px-8 lg:flex-row lg:gap-14">
        <p className="shrink-0 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Supported by</p>
        <ul className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10 lg:gap-12">
          {PROGRAMS.map(({ name, program, src, width, height }, index) => (
            <li
              key={name}
              data-reveal=""
              style={{ "--enter-delay": `${380 + index * 90}ms` } as CSSProperties}
              className="enter grid grid-cols-[124px_auto] items-center gap-3.5 md:flex"
            >
              <Image src={src} alt={name} width={width} height={height} className="shrink-0 justify-self-end" />
              <span className="whitespace-nowrap text-[11px] font-medium uppercase leading-snug tracking-wider text-muted-foreground">
                {program[0]}
                <br />
                {program[1]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
