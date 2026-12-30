import { motion } from "framer-motion";
import { CERTIFICATIONS } from "../data/portfolio";
import { ArrowUpRightIcon } from "./Icons";
import SectionHeader from "./SectionHeader";

export default function Certifications() {
  return (
    <section
      id="certifications"
      tabIndex={-1}
      className="border-t border-line bg-surface py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          index="07"
          label="Certifications"
          heading="Credentials & coursework."
        />

        <ul className="divide-y divide-line border border-line bg-card">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.li
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid grid-cols-1 gap-4 p-6 transition-colors hover:bg-card-hover sm:grid-cols-12 sm:items-center sm:gap-6 sm:p-7"
            >
              <div className="sm:col-span-6">
                <h3 className="text-base font-bold tracking-[-0.015em] text-ink sm:text-lg">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-secondary">{cert.issuer}</p>
                {cert.credentialId && (
                  <p className="mt-2 font-mono text-[11px] break-all text-muted">
                    Credential ID: {cert.credentialId}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:col-span-3">
                <span className="font-mono text-xs text-secondary">
                  {cert.date}
                </span>
                {cert.score && (
                  <span className="border border-accent px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                    Score: {cert.score}
                  </span>
                )}
              </div>

              <div className="sm:col-span-3 sm:text-right">
                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Verify credential for ${cert.title}`}
                    className="inline-flex items-center gap-1.5 border border-accent px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-accent hover:text-accent-fg"
                  >
                    <span>Verify Credential</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    Certificate Completed
                  </span>
                )}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
