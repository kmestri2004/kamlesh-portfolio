import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

export default function Skills() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      className="border-t border-line bg-surface py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          index="02"
          label="Technical Skills"
          heading="Tools & technologies."
          description="Technologies, systems, and foundational tools I work with across programming, cloud, DevOps, databases, web development, and networking."
        />

        <div className="grid grid-cols-1 border-t border-l border-line md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between border-r border-b border-line bg-card p-7 transition-colors hover:bg-card-hover sm:p-8"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-ink">
                    {category.title}
                  </h3>
                  <span className="font-mono text-[11px] text-muted">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {category.description}
                </p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
                {category.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink"
                  >
                    <span>{skill.name}</span>
                    {skill.status && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary">
                        ({skill.status})
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}

          {/* Quiet editorial closing cell on desktop 3-col grid */}
          <div className="hidden flex-col justify-between border-r border-b border-line bg-surface p-8 lg:flex">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
              Approach
            </p>
            <p className="text-sm leading-6 text-secondary">
              Continuously deepening practical experience through lab environments,
              containerized projects, and autonomous networking research.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
