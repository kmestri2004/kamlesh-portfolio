import { motion } from "framer-motion";
import { ACHIEVEMENTS } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

export default function Achievements() {
  return (
    <section
      id="achievements"
      tabIndex={-1}
      className="border-t border-[#E5E5E5] bg-white py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeader
          index="06"
          label="Achievements"
          heading="Milestones & participation."
        />

        <ol className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-10"
            >
              <div className="sm:col-span-3">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#111111]">
                  {item.period}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#737373]">
                  {item.category}
                </p>
              </div>

              <div className="sm:col-span-9">
                <h3 className="text-xl font-bold tracking-[-0.02em] text-[#111111] sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-[#595959] sm:text-[15px]">
                  {item.details}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
