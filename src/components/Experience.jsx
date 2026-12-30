import { motion } from "framer-motion";
import { EXPERIENCES } from "../data/portfolio";
import { ArrowUpRightIcon } from "./Icons";
import SectionHeader from "./SectionHeader";

export default function Experience() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="border-t border-[#E5E5E5] bg-[#F7F7F7] py-20 sm:py-24 lg:py-32"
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
            className="pointer-events-none absolute top-2 bottom-2 left-0 hidden w-px bg-[#D4D4D4] sm:block"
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
                className="relative grid grid-cols-1 gap-8 border border-[#E5E5E5] bg-white p-7 sm:p-9 lg:grid-cols-12 lg:gap-12 lg:p-10"
              >
                {/* Sharp monochrome timeline node */}
                <span
                  aria-hidden="true"
                  className="hidden sm:absolute sm:top-10 sm:-left-8 sm:block sm:h-2.5 sm:w-2.5 sm:-translate-x-1/2 sm:bg-[#111111]"
                />

                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-block border border-[#111111] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#111111]">
                      {item.employmentType}
                    </span>

                    {item.duration && (
                      <span className="inline-block border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#595959]">
                        {item.duration}
                      </span>
                    )}

                    {hasDateRange && (
                      <span className="font-mono text-[11px] text-[#737373]">
                        {dateLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.025em] text-[#111111] sm:text-3xl">
                    {item.role}
                  </h3>

                  {item.website ? (
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <a
                        href={item.website}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Visit ${item.organization} website`}
                        className="inline-flex items-center gap-1.5 text-base font-medium text-[#111111] underline decoration-[#D4D4D4] underline-offset-4 transition-colors hover:decoration-[#111111]"
                      >
                        <span>{item.organization}</span>
                        <ArrowUpRightIcon className="h-4 w-4 text-[#737373]" />
                      </a>
                    </div>
                  ) : (
                    <p className="mt-2 text-base font-medium text-[#595959]">
                      {item.organization}
                    </p>
                  )}

                  {item.location && (
                    <p className="mt-1 font-mono text-xs text-[#737373]">
                      {item.location}
                    </p>
                  )}

                  <p className="mt-5 text-sm leading-7 text-[#595959] sm:text-[15px]">
                    {item.summary}
                  </p>

                  {item.closingNote && (
                    <p className="mt-3 text-sm leading-7 text-[#595959]">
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
                          className="border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-1 font-mono text-[11px] text-[#111111]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="lg:col-span-7">
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#595959]">
                    {item.itemsLabel}
                  </p>

                  <ol className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
                    {item.items.map((entry) => (
                      <li
                        key={entry.number}
                        className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                      >
                        <span className="font-mono text-xs text-[#737373] sm:col-span-1">
                          {entry.number}
                        </span>
                        <h4 className="text-sm font-semibold text-[#111111] sm:col-span-4 sm:text-[15px]">
                          {entry.title}
                        </h4>
                        {entry.points ? (
                          <ul className="space-y-1 text-sm leading-6 text-[#595959] sm:col-span-7">
                            {entry.points.map((point) => (
                              <li key={point} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-[10px] h-1 w-1 shrink-0 bg-[#111111]"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm leading-6 text-[#595959] sm:col-span-7">
                            {entry.detail}
                          </p>
                        )}
                      </li>
                    ))}
                  </ol>

                  {item.responsibilities && item.responsibilities.length > 0 && (
                    <div className="mt-8 border-t border-[#E5E5E5] pt-6">
                      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#595959]">
                        {item.responsibilitiesLabel || "Key Responsibilities"}
                      </p>
                      <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm leading-6 text-[#595959] md:grid-cols-2">
                        {item.responsibilities.map((resp) => (
                          <li key={resp} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-[10px] h-1 w-1 shrink-0 bg-[#111111]"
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
