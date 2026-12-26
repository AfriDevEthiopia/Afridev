import { SERVICES } from "@/lib/site";
import { CheckIcon } from "./icons";
import { SectionHeading } from "./section-heading";

// The first three are what clients mostly hire us for; the rest are listed compactly
const MAIN = SERVICES.slice(0, 3);
const MORE = SERVICES.slice(3);

export function Services() {
  return (
    <section id="services" data-afd-section="services" aria-labelledby="services-title">
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <SectionHeading
          eyebrow="Services"
          id="services-title"
          title="What we build"
          description="End-to-end product engineering, from the first prototype to production infrastructure."
        />
        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-12">
          {MAIN.map((service, index) => (
            <li key={service.title} data-reveal="" className="flex flex-col border-t border-border pt-6">
              <span className="text-[13px] font-medium tabular-nums text-primary-text">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-[17px] font-semibold tracking-[-0.01em] text-foreground">{service.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-body">{service.description}</p>
              <ul className="mt-4 space-y-2">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-body">
                    <CheckIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div data-reveal="" className="mt-12 rounded-2xl border border-border bg-surface p-5 sm:mt-14 sm:p-8">
          <h3 className="text-[13px] font-semibold text-muted-foreground">We also do</h3>
          <ul className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-3 lg:gap-x-10">
            {MORE.map((service) => (
              <li key={service.title}>
                <h4 className="text-[15px] font-semibold text-foreground">{service.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-body">{service.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
