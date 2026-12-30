import { SITE_CONFIG } from "../data/portfolio";
import { ArrowUpIcon, GitHubIcon, LinkedInIcon } from "./Icons";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { socials } = SITE_CONFIG;

  return (
    <footer className="border-t border-line bg-band-bg text-band-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <div className="flex flex-col gap-2">
          <a
            href="#home"
            className="w-fit text-2xl font-black tracking-[-0.06em] text-band-ink transition-opacity hover:opacity-75"
          >
            {SITE_CONFIG.brand}
          </a>
          <p className="text-xs text-band-muted">
            &copy; {CURRENT_YEAR} {SITE_CONFIG.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-2 text-xs font-medium text-band-secondary transition-colors hover:text-band-ink"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          {socials.linkedin ? (
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 text-xs font-medium text-band-secondary transition-colors hover:text-band-ink"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-2 text-xs text-band-muted"
              title="Configure socials.linkedin in src/data/portfolio.js"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </span>
          )}

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 border border-band-line px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-band-ink transition-colors hover:border-band-btn-bg hover:bg-band-btn-bg hover:text-band-btn-fg"
          >
            <span>Back to top</span>
            <ArrowUpIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
