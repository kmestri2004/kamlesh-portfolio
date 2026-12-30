import { motion } from "framer-motion";

export default function SectionHeader({
  index,
  label,
  heading,
  description,
  dark = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 md:mb-16"
    >
      <p
        className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] ${
          dark ? "text-neutral-400" : "text-[#595959]"
        }`}
      >
        <span>{index}</span>
        <span
          className={`inline-block h-px w-8 ${dark ? "bg-neutral-500" : "bg-[#111111]"}`}
          aria-hidden="true"
        />
        <span>{label}</span>
      </p>

      <h2
        className={`mt-5 text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-5xl ${
          dark ? "text-white" : "text-[#111111]"
        }`}
      >
        {heading}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-2xl text-base leading-7 ${
            dark ? "text-neutral-300" : "text-[#595959]"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
