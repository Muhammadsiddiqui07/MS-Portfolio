import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Sparkles, CheckCircle2 } from "lucide-react";
import projectsData from "../data/projects.json";
import { PROJECT_IMAGES } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const featuredProject = useMemo(
    () => projectsData.find((p) => p.featured),
    []
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projectsData.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    const rest = projectsData.filter((p) => !p.featured);
    if (activeCategory === "All") return rest;
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const resolveImage = (project) =>
    project.imageUrl || PROJECT_IMAGES[project.imageKey] || PROJECT_IMAGES.fallback;

  return (
    <section id="projects" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects built for scale, clarity, and real-world impact."
          description="Data-driven project catalog featuring my AI final-year project alongside full-stack MERN and systems engineering builds."
        />

        {/* Featured Spotlight Card (GRADIANT) */}
        {featuredProject && (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="mb-10 rounded-3xl overflow-hidden bg-white/85 dark:bg-white/[0.04] border border-cyan-500/30 dark:border-cyan-400/25 backdrop-blur-xl shadow-glow transition-colors"
          >
            <div className="grid lg:grid-cols-12 gap-0">
              {/* Preview */}
              <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-slate-900 overflow-hidden group">
                <img
                  src={resolveImage(featuredProject)}
                  alt={`${featuredProject.title} preview`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/75 via-slate-950/15 to-transparent" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-cyan-400/40 text-cyan-300 font-mono text-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  Featured Project
                </div>
              </div>

              {/* Details */}
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                      {featuredProject.subtitle}
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25">
                      {featuredProject.status}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                    {featuredProject.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {featuredProject.description}
                  </p>

                  {featuredProject.highlights?.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {featuredProject.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {featuredProject.tech.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {featuredProject.liveUrl && (
                      <MagneticButton>
                        <a
                          href={featuredProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-cyan-600 hover:bg-cyan-500 text-white dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300 transition-colors"
                        >
                          Live Demo
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </MagneticButton>
                    )}
                    {featuredProject.githubUrl && (
                      <MagneticButton>
                        <a
                          href={featuredProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-200 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                        >
                          <Github className="w-4 h-4" />
                          Source Code
                        </a>
                      </MagneticButton>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {categories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? "bg-slate-900 text-white dark:bg-cyan-400 dark:text-slate-950 shadow-sm"
                    : "bg-white/70 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group rounded-2xl overflow-hidden bg-white/80 dark:bg-white/[0.035] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl flex flex-col justify-between hover:border-cyan-500/40 transition-colors"
            >
              <div>
                {/* Preview Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <img
                    src={resolveImage(project)}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 font-mono text-[11px] px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md text-slate-200 border border-white/15">
                    {project.category}
                  </span>
                </div>

                {/* Body */}
                <div className="p-6 space-y-3">
                  <div>
                    <p className="font-mono text-xs text-cyan-600 dark:text-cyan-400">
                      {project.subtitle}
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-1">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Footer: Tech & Links */}
              <div className="px-6 pb-6 pt-2 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-slate-200/70 dark:border-white/10">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
                    >
                      Live Demo
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
