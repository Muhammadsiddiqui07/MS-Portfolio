import { motion } from "framer-motion";
import {
  FaHtml5,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaLock,
  FaServer,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiVite,
  SiFirebase,
  SiExpress,
  SiPython,
  SiDotnet,
  SiGit,
  SiMongodb,
  SiPostman,
  SiNextdotjs,
  SiRedux,
  SiMysql,
  SiFigma,
  SiDocker,
  SiGithubactions,
  SiLinux,
  SiVercel,
} from "react-icons/si";
import { SKILL_GROUPS } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

const SKILL_ICONS = {
  react: <FaReact className="w-5 h-5 text-cyan-500 dark:text-cyan-400" />,
  nextjs: <SiNextdotjs className="w-5 h-5 text-slate-900 dark:text-white" />,
  tailwind: <SiTailwindcss className="w-5 h-5 text-sky-500 dark:text-cyan-400" />,
  redux: <SiRedux className="w-5 h-5 text-purple-500 dark:text-purple-400" />,
  js: <FaJsSquare className="w-5 h-5 text-amber-500 dark:text-yellow-400" />,
  html: <FaHtml5 className="w-5 h-5 text-orange-500" />,
  node: <FaNodeJs className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
  express: <SiExpress className="w-5 h-5 text-slate-700 dark:text-slate-200" />,
  python: <SiPython className="w-5 h-5 text-amber-500 dark:text-yellow-400" />,
  dotnet: <SiDotnet className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />,
  lock: <FaLock className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />,
  mongodb: <SiMongodb className="w-5 h-5 text-emerald-500" />,
  firebase: <SiFirebase className="w-5 h-5 text-amber-500" />,
  mysql: <SiMysql className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
  docker: <SiDocker className="w-5 h-5 text-sky-500 dark:text-sky-400" />,
  githubactions: <SiGithubactions className="w-5 h-5 text-blue-500 dark:text-blue-400" />,
  linux: <SiLinux className="w-5 h-5 text-slate-800 dark:text-amber-300" />,
  // nginx: <SiNginx className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
  vercel: <SiVercel className="w-4 h-4 text-slate-900 dark:text-white" />,
  git: <SiGit className="w-5 h-5 text-orange-600 dark:text-orange-500" />,
  github: <FaGithub className="w-5 h-5 text-slate-900 dark:text-white" />,
  postman: <SiPostman className="w-5 h-5 text-orange-500" />,
  vite: <SiVite className="w-5 h-5 text-violet-500 dark:text-purple-400" />,
  figma: <SiFigma className="w-5 h-5 text-pink-500" />,
  systemdesign: <FaServer className="w-5 h-5 text-pink-500" />,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Tools I reach for to ship reliable software."
          description="Organized across the full MERN + Python stack — from responsive interfaces to indexed databases."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {SKILL_GROUPS.map((group, groupIndex) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: groupIndex * 0.06 }}
              className={`${group.span} rounded-2xl bg-white/80 dark:bg-white/[0.035] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl p-6 hover:border-cyan-500/40 transition-colors`}
            >
              <div className="mb-5">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {group.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  {group.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -2 }}
                    transition={{ type: "spring", stiffness: 350, damping: 22 }}
                    className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-100/90 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 hover:border-cyan-500/40 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors"
                  >
                    {SKILL_ICONS[skill.iconKey]}
                    <span>{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
