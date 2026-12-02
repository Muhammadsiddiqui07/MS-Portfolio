import { motion } from "framer-motion";
import { GraduationCap, MapPin, Terminal, Award } from "lucide-react";
import { ABOUT_STATS, PROFILE } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

const cardMotion = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45 },
};

const bentoCardClass =
  "rounded-2xl bg-white/80 dark:bg-white/[0.035] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl p-6 shadow-sm hover:border-cyan-500/40 transition-colors";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="About"
          title="Engineering products from database schema to pixel polish."
          description="Final-year Computer Science undergraduate combining production MERN experience with solid CS fundamentals."
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {/* Portrait Tile */}
          <motion.div
            {...cardMotion}
            className={`${bentoCardClass} md:col-span-2 md:row-span-2 p-3 flex flex-col justify-between overflow-hidden`}
          >
            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl bg-slate-900">
              <img
                src={PROFILE.profileImage}
                alt="Portrait of Muhammad Siddiqui"
                loading="lazy"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="pt-3 px-2 pb-1 flex items-center justify-between">
              <div>
                <p className="font-display font-semibold text-slate-900 dark:text-white text-sm">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-cyan-500" />
                  {PROFILE.location}
                </p>
              </div>
              <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25">
                CS &apos;27
              </span>
            </div>
          </motion.div>

          {/* Main Bio Tile */}
          <motion.div
            {...cardMotion}
            className={`${bentoCardClass} md:col-span-4 flex flex-col justify-between gap-4`}
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                <Terminal className="w-3.5 h-3.5" />
                Developer Profile
              </div>
              <p className="text-slate-700 dark:text-slate-300 text-base leading-relaxed">
                I&apos;m <span className="font-semibold text-slate-900 dark:text-white">Muhammad Siddiqui</span>, an
                associate-level{" "}
                <span className="font-semibold text-cyan-600 dark:text-cyan-400">
                  MERN Stack Developer at AHST Visions
                </span>{" "}
                and a final-year Computer Science student at{" "}
                <span className="font-semibold text-slate-900 dark:text-white">PAF-KIET University</span>. I
                specialize in architecting fast REST APIs with Node.js, Express, and MongoDB alongside crisp,
                accessible UIs in React.js, Next.js, and Tailwind CSS.
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Beyond web development, I work with Python (Scikit-Learn &amp; AI pipelines), React Native,
                Data Structures &amp; Algorithms, and TCP network programming — taking ideas from system design
                to clean production deployment.
              </p>
            </div>
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/70 dark:border-white/10 pt-3">
              &ldquo;Code with creativity, design with purpose, and ship with reliability.&rdquo;
            </p>
          </motion.div>

          {/* Quick Stats Row (3 equal-width Bento Tiles aligned under Bio) */}
          <div className="md:col-span-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ABOUT_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`${bentoCardClass} flex flex-col justify-between`}
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {stat.label}
                </span>
                <div className="my-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
                  {stat.value}
                </div>
                <span className="text-xs text-cyan-600 dark:text-cyan-400 font-medium">
                  {stat.detail}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Education & Focus Bento Tile */}
          <motion.div
            {...cardMotion}
            className={`${bentoCardClass} md:col-span-3 flex items-start gap-4`}
          >
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-slate-900 dark:text-white text-base">
                BS Computer Science — PAF-KIET
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Expected Graduation 2027 · Final-Year Project: <span className="text-slate-900 dark:text-slate-200 font-medium">GRADIANT</span> (AI Study Assistant)
              </p>
            </div>
          </motion.div>

          <motion.div
            {...cardMotion}
            className={`${bentoCardClass} md:col-span-3 flex items-start gap-4`}
          >
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-slate-900 dark:text-white text-base">
                Core CS &amp; Full-Stack Focus
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Data Structures, RESTful Microservices, JWT/RBAC Auth, Automata Theory &amp; Applied ML
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
