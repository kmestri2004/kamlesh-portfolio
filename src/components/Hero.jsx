import { useState } from "react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "../data/portfolio";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
} from "./Icons";
import { FloatingDots } from "./ui/floating-dots";

export default function Hero() {
  const [resumeNotice, setResumeNotice] = useState("");
  const { availability, socials } = SITE_CONFIG;

  const handleResumeDownload = async (event) => {
    event.preventDefault();
    setResumeNotice("");

    try {
      const response = await fetch(SITE_CONFIG.resumeUrl, { method: "HEAD" });
      const contentType = response.headers.get("content-type") || "";
      if (response.ok && contentType.includes("pdf")) {
        const link = document.createElement("a");
        link.href = SITE_CONFIG.resumeUrl;
        link.download = SITE_CONFIG.resumeFileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
      setResumeNotice(
        "Resume PDF not added yet. Place your file at public/Kamlesh-Mestri-Resume.pdf to enable instant download."
      );
    } catch {
      setResumeNotice(
        "Unable to verify resume file right now. Place your file at public/Kamlesh-Mestri-Resume.pdf to enable download."
      );
    }
  };

  return (
    <section
      id="home"
      tabIndex={-1}
      className="relative flex min-h-[min(calc(100svh-4.5rem),54rem)] flex-col justify-between overflow-x-clip bg-canvas"
    >
      {/* Whisper-quiet slow drifting technical grid across Hero background */}
      <div
        aria-hidden="true"
        className="hero-tech-grid-wrap pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="hero-tech-grid absolute" />
      </div>

      {/* Subtle architectural grid accent on desktop right edge */}
      <div
        aria-hidden="true"
        className="hero-grid-pattern pointer-events-none absolute top-0 right-0 z-0 hidden h-[68%] w-[34%] border-b border-l border-line opacity-70 lg:block"
      />

      {/* Floating particles & faint topology lines scoped strictly to Hero background */}
      <FloatingDots
        count={40}
        mobileCount={18}
        minRadius={2}
        maxRadius={4}
        minSpeed={0.18}
        maxSpeed={0.5}
        connectDistance={165}
        className="z-0 text-ink opacity-[0.42]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Top label + minimal configurable availability indicator */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2.5 sm:mb-9 sm:gap-4">
            <p className="flex items-center gap-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted sm:gap-3 sm:text-xs sm:tracking-[0.22em]">
              <span className="inline-block h-px w-6 shrink-0 bg-accent sm:w-8" aria-hidden="true" />
              <span>{SITE_CONFIG.heroLabel}</span>
            </p>

            <p className="inline-flex items-center gap-2 border border-line bg-canvas px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-secondary sm:gap-2.5 sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[0.14em]">
              <span
                className={`h-1.5 w-1.5 shrink-0 ${
                  availability.isAvailable ? "bg-accent" : "border border-muted bg-transparent"
                }`}
                aria-hidden="true"
              />
              <span>
                {availability.isAvailable
                  ? availability.availableLabel
                  : availability.neutralLabel}
              </span>
            </p>
          </div>

          {/* Primary editorial display heading + personal portrait (side-by-side on mobile and desktop) */}
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-8">
              <h1 className="text-[clamp(1.75rem,8.4vw,3rem)] font-black leading-[0.9] tracking-[-0.06em] text-ink sm:text-[clamp(3rem,8.2vw,5.25rem)] lg:text-[clamp(4.5rem,8.5vw,8rem)]">
                <span className="block">{SITE_CONFIG.firstName}</span>
                <span className="block text-display-muted">{SITE_CONFIG.lastName}</span>
              </h1>
              <p className="mt-3 text-xs font-semibold leading-snug tracking-[-0.01em] text-ink sm:hidden">
                {SITE_CONFIG.heroTitle}
              </p>
            </div>

            <div className="shrink-0 lg:col-span-4 lg:justify-self-end">
              <figure className="group w-[96px] min-[360px]:w-[108px] min-[390px]:w-[116px] min-[420px]:w-[128px] sm:w-[190px] md:w-[220px] lg:w-[260px]">
                <div className="overflow-hidden rounded-lg border border-line bg-surface p-1 transition-colors duration-300 group-hover:border-accent sm:p-2">
                  <div className="aspect-[3/4] overflow-hidden rounded-[6px] bg-card">
                    <img
                      src="/profile.jpg"
                      alt="Portrait of Kamlesh Mestri"
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
                    />
                  </div>
                </div>
              </figure>
            </div>
          </div>

          {/* Subtitle, description, CTAs, and social links */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-line pt-5 sm:mt-8 sm:gap-8 sm:pt-7 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <p className="hidden text-lg font-semibold tracking-[-0.015em] text-ink sm:block sm:text-xl md:text-2xl">
                {SITE_CONFIG.heroTitle}
              </p>
              <p className="max-w-xl text-sm leading-6 text-secondary sm:mt-3 sm:text-base sm:leading-7">
                {SITE_CONFIG.heroDescription}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 bg-accent px-4 py-3 text-xs font-medium text-accent-fg transition-colors hover:bg-accent-hover sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </a>

                <a
                  href={SITE_CONFIG.resumeUrl}
                  download={SITE_CONFIG.resumeFileName}
                  onClick={handleResumeDownload}
                  className="inline-flex items-center gap-2 border border-accent bg-canvas px-4 py-3 text-xs font-medium text-ink transition-colors hover:bg-accent hover:text-accent-fg sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  <span>Download Resume</span>
                  <DownloadIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </a>
              </div>

              {resumeNotice && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-4 max-w-xl border-l-2 border-accent bg-surface px-4 py-2.5 text-xs leading-5 text-secondary"
                >
                  {resumeNotice}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-6 lg:col-span-5 lg:justify-end">
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Kamlesh Mestri on GitHub"
                className="inline-flex items-center gap-2 border-b border-transparent pb-1 text-sm font-medium text-ink transition-colors hover:border-accent"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-muted" />
              </a>

              {socials.linkedin ? (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit Kamlesh Mestri on LinkedIn"
                  className="inline-flex items-center gap-2 border-b border-transparent pb-1 text-sm font-medium text-ink transition-colors hover:border-accent"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-muted" />
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 pb-1 text-sm text-muted"
                  title="Configure socials.linkedin in src/data/portfolio.js"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn (Configurable)</span>
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Editorial bottom scroll cue */}
      <div className="relative z-20 border-t border-line">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted sm:px-8 lg:px-12">
          <span>Developer · Cloud &amp; DevOps · Educator</span>
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-ink transition-opacity hover:opacity-60"
          >
            <span className="hidden sm:inline">Scroll to explore</span>
            <ArrowDownIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
