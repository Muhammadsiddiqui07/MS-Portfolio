import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { EXPERIENCES } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Experience"
          title="Shipping production features in agile teams."
          description="Measured impact across backend performance, UI reliability, and design-system execution."
        />

        <div className="relative max-w-4xl space-y-6 before:absolute before:left-5 sm:before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-white/10">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative pl-14 sm:pl-16"
            >
              {/* Timeline Node */}
              <div
                className={`absolute left-0 top-6 w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center font-display font-bold text-base border ${
                  exp.current
                    ? "bg-cyan-500/15 border-cyan-500/50 text-cyan-600 dark:text-cyan-300 shadow-glow-sm"
                    : "bg-white dark:bg-[#0D131F] border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-300"
                }`}
              >
                {exp.monogram}
              </div>

              {/* Card */}
              <div className="rounded-2xl bg-white/80 dark:bg-white/[0.035] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl p-6 sm:p-7 hover:border-cyan-500/40 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5 mt-0.5">
                      <Briefcase className="w-3.5 h-3.5" />
                      {exp.company} ·{" "}
                      <span className="text-slate-500 dark:text-slate-400 font-normal">
                        {exp.location}
                      </span>
                    </p>
                  </div>

                  <span
                    className={`font-mono text-xs px-3 py-1 rounded-full border ${
                      exp.current
                        ? "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/30"
                        : "bg-slate-100 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10"
                    }`}
                  >
                    {exp.period}
                  </span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  {exp.achievements.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-cyan-500 mt-1 text-xs" aria-hidden="true">
                        ▹
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
