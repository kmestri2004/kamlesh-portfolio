import { motion } from "framer-motion";
import { ABOUT } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="border-t border-line bg-canvas py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              index={ABOUT.index}
              label={ABOUT.label}
              heading={ABOUT.heading}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="space-y-5 text-base leading-8 text-secondary sm:text-[17px]">
              {ABOUT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={index === 0 ? "text-ink font-medium" : ""}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-12 grid grid-cols-1 border-t border-l border-line sm:grid-cols-2">
              {ABOUT.highlights.map((item) => (
                <div
                  key={item.label}
                  className="border-r border-b border-line bg-card p-6"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-2.5 text-base font-semibold leading-6 text-ink">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Education timeline */}
            <div className="mt-12">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                Education
              </p>
              <ol className="divide-y divide-line border-y border-line">
                {ABOUT.education.map((entry) => (
                  <li
                    key={entry.degree}
                    className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <div className="sm:col-span-9">
                      <h3 className="text-sm font-semibold text-ink sm:text-[15px]">
                        {entry.degree}
                      </h3>
                      <p className="mt-0.5 text-xs leading-5 text-secondary sm:text-sm">
                        {entry.institution}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:col-span-3 sm:flex-col sm:items-end sm:text-right">
                      <span className="font-mono text-xs text-ink">
                        {entry.period}
                      </span>
                      {entry.detail && (
                        <span className="font-mono text-[11px] text-secondary">
                          {entry.detail}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Spoken languages */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                Languages
              </span>
              <ul className="flex flex-wrap gap-2" aria-label="Spoken languages">
                {ABOUT.languages.map((lang) => (
                  <li
                    key={lang}
                    className="border border-line bg-surface px-3 py-1 text-xs font-medium text-ink"
                  >
                    {lang}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
