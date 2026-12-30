import { motion } from "framer-motion";
import { EXPERIENCES } from "../data/portfolio";
import { ArrowUpRightIcon } from "./Icons";
import SectionHeader from "./SectionHeader";

export default function Experience() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="border-t border-line bg-surface py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          index="04"
          label="Experience"
          heading="Internship & teaching."
        />

        <div className="relative space-y-10 sm:pl-8 md:space-y-12">
          {/* Minimal vertical timeline rail */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-0 hidden w-px bg-line-strong sm:block"
          />

          {EXPERIENCES.map((item, idx) => {
            const hasDateRange = Boolean(item.startDate || item.endDate);
            const dateLabel = [item.startDate, item.endDate]
              .filter(Boolean)
              .join(" — ");

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative grid grid-cols-1 gap-8 border border-line bg-card p-7 sm:p-9 lg:grid-cols-12 lg:gap-12 lg:p-10"
              >
                {/* Sharp monochrome timeline node */}
                <span
                  aria-hidden="true"
                  className="hidden sm:absolute sm:top-10 sm:-left-8 sm:block sm:h-2.5 sm:w-2.5 sm:-translate-x-1/2 sm:bg-accent"
                />

                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-block border border-accent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                      {item.employmentType}
                    </span>

                    {item.duration && (
                      <span className="inline-block border border-line bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-secondary">
                        {item.duration}
                      </span>
                    )}

                    {hasDateRange && (
                      <span className="font-mono text-[11px] text-muted">
                        {dateLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.025em] text-ink sm:text-3xl">
                    {item.role}
                  </h3>

                  {item.website ? (
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <a
                        href={item.website}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Visit ${item.organization} website`}
                        className="inline-flex items-center gap-1.5 text-base font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
                      >
                        <span>{item.organization}</span>
                        <ArrowUpRightIcon className="h-4 w-4 text-muted" />
                      </a>
                    </div>
                  ) : (
                    <p className="mt-2 text-base font-medium text-secondary">
                      {item.organization}
                    </p>
                  )}

                  {item.location && (
                    <p className="mt-1 font-mono text-xs text-muted">
                      {item.location}
                    </p>
                  )}

                  <p className="mt-5 text-sm leading-7 text-secondary sm:text-[15px]">
                    {item.summary}
                  </p>

                  {item.closingNote && (
                    <p className="mt-3 text-sm leading-7 text-secondary">
                      {item.closingNote}
                    </p>
                  )}

                  {item.technologies && item.technologies.length > 0 && (
                    <ul
                      aria-label={`${item.organization} technologies`}
                      className="mt-6 flex flex-wrap gap-2"
                    >
                      {item.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="lg:col-span-7">
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
                    {item.itemsLabel}
                  </p>

                  <ol className="divide-y divide-line border-y border-line">
                    {item.items.map((entry) => (
                      <li
                        key={entry.number}
                        className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                      >
                        <span className="font-mono text-xs text-muted sm:col-span-1">
                          {entry.number}
                        </span>
                        <h4 className="text-sm font-semibold text-ink sm:col-span-4 sm:text-[15px]">
                          {entry.title}
                        </h4>
                        {entry.points ? (
                          <ul className="space-y-1 text-sm leading-6 text-secondary sm:col-span-7">
                            {entry.points.map((point) => (
                              <li key={point} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-[10px] h-1 w-1 shrink-0 bg-accent"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm leading-6 text-secondary sm:col-span-7">
                            {entry.detail}
                          </p>
                        )}
                      </li>
                    ))}
                  </ol>

                  {item.responsibilities && item.responsibilities.length > 0 && (
                    <div className="mt-8 border-t border-line pt-6">
                      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
                        {item.responsibilitiesLabel || "Key Responsibilities"}
                      </p>
                      <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm leading-6 text-secondary md:grid-cols-2">
                        {item.responsibilities.map((resp) => (
                          <li key={resp} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-[10px] h-1 w-1 shrink-0 bg-accent"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
