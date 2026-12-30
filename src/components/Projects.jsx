import { motion } from "framer-motion";
import { PROJECTS } from "../data/portfolio";
import { ArrowDownIcon, ArrowUpRightIcon, GitHubIcon } from "./Icons";
import SectionHeader from "./SectionHeader";

export default function Projects() {
  return (
    <section
      id="projects"
      tabIndex={-1}
      className="border-t border-[#E5E5E5] bg-white py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          index="03"
          label="Featured Projects"
          heading="Selected work."
          description="Practical projects spanning autonomous networking research, full-stack restaurant ordering architecture, and 3D Android game development."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {PROJECTS.map((project, idx) => {
            const { documentation, paperAnchor, github, demo } = project.links;
            const hasAnyLink = Boolean(documentation || paperAnchor || github || demo);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex h-full flex-col justify-between border border-[#E5E5E5] bg-white p-7 transition-colors duration-200 hover:border-[#111111] sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-[#E5E5E5] pb-5">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#737373]">
                      {project.category}
                    </span>
                    <span className="font-mono text-sm font-medium text-[#111111]">
                      {project.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-bold tracking-[-0.025em] text-[#111111]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#595959] sm:text-[15px]">
                    {project.description}
                  </p>

                  {project.highlights && project.highlights.length > 0 && (
                    <ul
                      aria-label={`${project.title} key features`}
                      className="mt-5 grid grid-cols-1 gap-y-2 border-t border-[#E5E5E5] pt-4 text-xs leading-5 text-[#595959]"
                    >
                      {project.highlights.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <span
                            className="mt-[7px] h-1 w-1 shrink-0 bg-[#111111]"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-8">
                  <ul
                    aria-label={`${project.title} technologies`}
                    className="flex flex-wrap gap-2"
                  >
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-1 font-mono text-[11px] text-[#111111]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#E5E5E5] pt-5">
                    {documentation && (
                      <a
                        href={documentation}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] transition-opacity hover:opacity-65"
                      >
                        <span>Documentation</span>
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                    )}

                    {paperAnchor && (
                      <a
                        href={paperAnchor}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] transition-opacity hover:opacity-65"
                      >
                        <span>Research Paper</span>
                        <ArrowDownIcon className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {github && (
                      <a
                        href={github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] transition-opacity hover:opacity-65"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {demo && (
                      <a
                        href={demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] transition-opacity hover:opacity-65"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {!hasAnyLink && (
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#737373]">
                        Repository / Demo URL configurable
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
