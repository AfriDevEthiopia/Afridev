import Image from "next/image";
import { LINKS } from "@/lib/site";
import { CurrentYear } from "./current-year";
import { GithubIcon, InstagramIcon, LinkedinIcon, TiktokIcon, UpworkIcon, XIcon, YoutubeIcon } from "./icons";

const COLUMNS = [
  {
    title: "Services",
    links: [
      { label: "Web development", href: "#services" },
      { label: "AI integration", href: "#services" },
      { label: "Mobile apps", href: "#services" },
      { label: "Cloud & DevOps", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our work", href: "#work" },
      { label: "Process", href: "#process" },
      { label: "Reviews", href: "#reviews" },
      { label: "Careers", href: LINKS.careers },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Book a call", href: "#contact" },
      { label: LINKS.email, href: `mailto:${LINKS.email}` },
      { label: "Upwork agency", href: LINKS.upwork },
    ],
  },
];

// Each network's own brand color. GitHub and X are black by design; TikTok adds its cyan and red edges.
const SOCIAL: { label: string; href: string; icon: typeof GithubIcon; color: string; fill?: string; filter?: string }[] = [
  { label: "AfriDev on GitHub", href: LINKS.github, icon: GithubIcon, color: "#181717" },
  { label: "AfriDev on LinkedIn", href: LINKS.linkedin, icon: LinkedinIcon, color: "#0A66C2" },
  { label: "AfriDev on TikTok", href: LINKS.tiktok, icon: TiktokIcon, color: "#000000", filter: "drop-shadow(-0.6px -0.6px 0 #25F4EE) drop-shadow(0.6px 0.6px 0 #FE2C55)" },
  { label: "AfriDev on Instagram", href: LINKS.instagram, icon: InstagramIcon, color: "#E4405F", fill: "url(#instagram-gradient)" },
  { label: "AfriDev on X", href: LINKS.x, icon: XIcon, color: "#000000" },
  { label: "AfriDev on YouTube", href: LINKS.youtube, icon: YoutubeIcon, color: "#FF0000" },
  { label: "AfriDev on Upwork", href: LINKS.upwork, icon: UpworkIcon, color: "#14A800" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 sm:gap-12 sm:px-8 sm:py-16 md:grid-cols-4 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <a href="#top" className="flex items-center gap-2.5" aria-label="AfriDev home">
            <Image src="/images/icons/Icon-Color.svg" alt="" width={22} height={24} />
            <span className="font-semibold tracking-tight text-foreground">AfriDev</span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Software agency building web, mobile and AI products for startups and tech teams. Based in Addis Ababa,
            working with clients worldwide.
          </p>
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <defs>
              <linearGradient id="instagram-gradient" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#FEDA75" />
                <stop offset="0.25" stopColor="#FA7E1E" />
                <stop offset="0.5" stopColor="#D62976" />
                <stop offset="0.75" stopColor="#962FBF" />
                <stop offset="1" stopColor="#4F5BD5" />
              </linearGradient>
            </defs>
          </svg>
          <ul className="mt-6 flex flex-wrap gap-2">
            {SOCIAL.map(({ label, href, icon: Icon, color, fill = "currentColor", filter }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border transition-colors hover:border-primary"
                >
                  <Icon className="h-4 w-4" fill={fill} style={{ color, filter }} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="text-[13px] font-semibold text-foreground">{column.title}</p>
            <ul className="mt-3 space-y-1">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    data-afd-event="nav_click"
                    data-afd-prop-to={link.label}
                    data-afd-prop-location="footer"
                    {...(link.label === "Book a call" ? { "data-afd-book": "" } : {})}
                    className="inline-block py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
          <p className="text-xs text-muted-foreground sm:text-[13px]">© <CurrentYear buildYear={new Date().getFullYear()} /> AfriDev. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
