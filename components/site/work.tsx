import Image from "next/image";
import { PROJECTS } from "@/lib/constants";
import type { Project } from "@/types";
import { ExternalIcon } from "./icons";
import { SectionHeading } from "./section-heading";

const CATEGORY: Record<string, string> = {
  "Mobile Development": "Mobile app",
  "AI Apps & Integration": "AI integration",
  "Web Application": "Web application",
};

// Show the strongest work first
const ORDER = ["agentx", "smartvid", "leadconnector", "masscardrequests"];

export function Work() {
  const projects = PROJECTS.filter(
    (project): project is Project & { image: string; link: string } => !!project.image && !!project.link,
  ).sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

  return (
    <section id="work" data-afd-section="work" aria-labelledby="work-title" className="border-y border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Our work"
          id="work-title"
          title="Products we’ve shipped"
          description="A selection of recent client work across AI and web."
        />
        <ul className="mt-12 grid gap-x-8 gap-y-12 sm:mt-14 sm:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
          {projects.map((project, index) => (
            <li key={project.id} data-reveal="">
              <a href={project.link} target="_blank" rel="noopener noreferrer" data-afd-event="project_open" data-afd-prop-project={project.title} className="group block">
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-tint">
                  <Image
                    src={project.image}
                    alt={`${project.title} product screenshot`}
                    fill
                    sizes="(min-width: 640px) 560px, 100vw"
                    className="object-cover object-top transition-transform duration-500 ease-[var(--ease-calm)] group-hover:scale-[1.03]"
                    priority={index < 2}
                  />
                </div>
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 sm:mt-6">
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground sm:text-xl">{project.title}</h3>
                  <span className="shrink-0 text-xs text-muted-foreground sm:text-[13px]">{CATEGORY[project.type] ?? project.type}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-body sm:text-[15px]">{project.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-text">
                  <span className="break-all sm:break-normal">Visit {new URL(project.link).hostname.replace(/^www\./, "")}</span>
                  <ExternalIcon className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
