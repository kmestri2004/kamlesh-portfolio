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
      className="relative flex min-h-[min(calc(100svh-4.5rem),54rem)] flex-col justify-between overflow-x-clip bg-white"
    >
      {/* Subtle architectural grid accent on desktop right edge */}
      <div
        aria-hidden="true"
        className="hero-grid-pattern pointer-events-none absolute top-0 right-0 hidden h-[68%] w-[34%] border-b border-l border-[#E5E5E5] opacity-60 lg:block"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Top label + minimal configurable availability indicator */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 sm:mb-9">
            <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#737373]">
              <span className="inline-block h-px w-8 shrink-0 bg-[#111111]" aria-hidden="true" />
              <span>{SITE_CONFIG.heroLabel}</span>
            </p>

            <p className="inline-flex items-center gap-2.5 border border-[#E5E5E5] bg-white px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#595959]">
              <span
                className={`h-1.5 w-1.5 shrink-0 ${
                  availability.isAvailable ? "bg-[#111111]" : "border border-[#737373] bg-transparent"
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

          {/* Primary editorial display heading */}
          <h1 className="text-[clamp(2.65rem,11vw,9rem)] font-black leading-[0.9] tracking-[-0.06em] text-[#111111]">
            <span className="block">{SITE_CONFIG.firstName}</span>
            <span className="block text-[#A3A3A3]">{SITE_CONFIG.lastName}</span>
          </h1>

          {/* Subtitle, description, CTAs, and social links */}
          <div className="mt-9 grid grid-cols-1 gap-8 border-t border-[#E5E5E5] pt-7 lg:mt-11 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <p className="text-lg font-semibold tracking-[-0.015em] text-[#111111] sm:text-xl md:text-2xl">
                {SITE_CONFIG.heroTitle}
              </p>
              <p className="mt-3 max-w-xl text-base leading-7 text-[#737373]">
                {SITE_CONFIG.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 bg-[#111111] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>

                <a
                  href={SITE_CONFIG.resumeUrl}
                  download={SITE_CONFIG.resumeFileName}
                  onClick={handleResumeDownload}
                  className="inline-flex items-center gap-2.5 border border-[#111111] bg-white px-6 py-3.5 text-sm font-medium text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                >
                  <span>Download Resume</span>
                  <DownloadIcon className="h-4 w-4" />
                </a>
              </div>

              {resumeNotice && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-4 max-w-xl border-l-2 border-[#111111] bg-[#F7F7F7] px-4 py-2.5 text-xs leading-5 text-[#595959]"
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
                className="inline-flex items-center gap-2 border-b border-transparent pb-1 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-[#737373]" />
              </a>

              {socials.linkedin ? (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit Kamlesh Mestri on LinkedIn"
                  className="inline-flex items-center gap-2 border-b border-transparent pb-1 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-[#737373]" />
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 pb-1 text-sm text-[#737373]"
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
      <div className="border-t border-[#E5E5E5]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#737373] sm:px-8 lg:px-12">
          <span>Developer · Cloud &amp; DevOps · Educator</span>
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-[#111111] transition-opacity hover:opacity-60"
          >
            <span className="hidden sm:inline">Scroll to explore</span>
            <ArrowDownIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
