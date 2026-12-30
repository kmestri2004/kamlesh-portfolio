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
      className="bg-[#111111] py-20 text-white sm:py-24 lg:py-32"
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
          className="grid scroll-mt-24 grid-cols-1 border border-white/15 lg:grid-cols-12"
        >
          <div className="p-7 sm:p-10 lg:col-span-8 lg:border-r lg:border-white/15 lg:p-12">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-400">
              {RESEARCH.journal}
            </p>

            <h3 className="mt-5 text-2xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-3xl lg:text-4xl">
              {RESEARCH.title}
            </h3>

            <div className="mt-6 space-y-4 text-base leading-7 text-neutral-300">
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
                  className="inline-flex items-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-[#111111] transition-colors hover:bg-neutral-200"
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
                  className="inline-flex items-center gap-2 border border-white/40 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  <span>Journal Publication</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          <dl className="divide-y divide-white/15 border-t border-white/15 bg-white/[0.03] lg:col-span-4 lg:border-t-0">
            {metadata.map((item) => (
              <div key={item.label} className="px-7 py-5 sm:px-8">
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                  {item.label}
                </dt>
                <dd
                  className={`mt-1.5 text-sm font-medium text-white sm:text-[15px] ${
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
