import { motion } from "framer-motion";
import { RESEARCH } from "../data/portfolio";
import { ArrowUpRightIcon } from "./Icons";
import SectionHeader from "./SectionHeader";

export default function Research() {
  const metadata = [
    { label: "Author", value: RESEARCH.author },
    { label: "Publication", value: RESEARCH.publication },
    { label: "Paper ID", value: RESEARCH.paperId, mono: true },
    { label: "e-ISSN", value: RESEARCH.eIssn, mono: true },
    { label: "Pages", value: RESEARCH.pages, mono: true },
  ];

  return (
    <section
      id="research"
      tabIndex={-1}
      className="border-t border-line bg-band-bg py-20 text-band-ink sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          index="05"
          label="Research & Publications"
          heading="Published research."
          dark
        />

        <motion.article
          id={RESEARCH.id}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid scroll-mt-24 grid-cols-1 border border-band-line lg:grid-cols-12"
        >
          <div className="p-7 sm:p-10 lg:col-span-8 lg:border-r lg:border-band-line lg:p-12">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-band-muted">
              {RESEARCH.journal}
            </p>

            <h3 className="mt-5 text-2xl font-bold leading-tight tracking-[-0.025em] text-band-ink sm:text-3xl lg:text-4xl">
              {RESEARCH.title}
            </h3>

            <div className="mt-6 space-y-4 text-base leading-7 text-band-secondary">
              {RESEARCH.description.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              {RESEARCH.links.documentation && (
                <a
                  href={RESEARCH.links.documentation}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-band-btn-bg px-6 py-3 text-sm font-semibold text-band-btn-fg transition-colors hover:bg-band-btn-hover"
                >
                  <span>View Documentation</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              )}

              {RESEARCH.links.publication && (
                <a
                  href={RESEARCH.links.publication}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-band-line px-6 py-3 text-sm font-medium text-band-ink transition-colors hover:border-band-ink hover:bg-band-surface"
                >
                  <span>Journal Publication</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          <dl className="divide-y divide-band-line border-t border-band-line bg-band-surface lg:col-span-4 lg:border-t-0">
            {metadata.map((item) => (
              <div key={item.label} className="px-7 py-5 sm:px-8">
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-band-muted">
                  {item.label}
                </dt>
                <dd
                  className={`mt-1.5 text-sm font-medium text-band-ink sm:text-[15px] ${
                    item.mono ? "font-mono tracking-[0.02em]" : ""
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.article>
      </div>
    </section>
  );
}
