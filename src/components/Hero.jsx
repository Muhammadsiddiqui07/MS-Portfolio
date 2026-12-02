import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";
import { Link } from "react-scroll";
import { Typewriter } from "react-simple-typewriter";
import { PROFILE } from "../data/portfolioData";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const socialItems = [
    { label: "GitHub", icon: <FaGithub className="w-4 h-4" />, url: PROFILE.socials.github },
    { label: "LinkedIn", icon: <FaLinkedin className="w-4 h-4" />, url: PROFILE.socials.linkedin },
    { label: "Instagram", icon: <FaInstagram className="w-4 h-4" />, url: PROFILE.socials.instagram },
    { label: "Facebook", icon: <FaFacebook className="w-4 h-4" />, url: PROFILE.socials.facebook },
  ];

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 backdrop-blur-md text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{PROFILE.level}</span>
            <span className="text-slate-400 dark:text-slate-600">·</span>
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <MapPin className="w-3 h-3 text-cyan-500" />
              {PROFILE.location}
            </span>
          </div>

          {/* Bold Display Headline */}
          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              {PROFILE.name}
            </h1>
            <p className="font-display text-xl sm:text-2xl lg:text-[1.65rem] font-semibold text-cyan-600 dark:text-cyan-400 min-h-[2.25rem]">
              <Typewriter
                words={PROFILE.taglines}
                loop={0}
                cursor
                cursorStyle="_"
                typeSpeed={55}
                deleteSpeed={35}
                delaySpeed={1800}
              />
            </p>
          </div>

          {/* Summary */}
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
            Final-year CS student at{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              {PROFILE.university} ({PROFILE.graduation})
            </span>{" "}
            and{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              {PROFILE.role}
            </span>
            . I design resilient APIs and crisp React &amp; Next.js interfaces
            backed by Node.js, Express, MongoDB, and Python.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <MagneticButton>
              <Link
                to="projects"
                smooth={true}
                duration={500}
                offset={-88}
                className="cursor-pointer inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-cyan-600 hover:bg-cyan-500 text-white dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300 shadow-glow-sm transition-colors"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvDownloadName}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm border border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/[0.04] text-slate-800 dark:text-slate-100 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-300 backdrop-blur-md transition-colors"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </MagneticButton>

            <MagneticButton>
              <Link
                to="contact"
                smooth={true}
                duration={500}
                offset={-88}
                className="cursor-pointer inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Contact
              </Link>
            </MagneticButton>
          </div>

          {/* Social Links Row */}
          <div className="flex items-center gap-3 pt-2">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-500">
              Connect
            </span>
            <span className="w-6 h-px bg-slate-300 dark:bg-white/10" aria-hidden="true" />
            <div className="flex items-center gap-2">
              {socialItems.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column — Glass Spotlight Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-3xl p-3 bg-white/70 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl shadow-2xl shadow-slate-900/10 dark:shadow-black/60">
            {/* Soft Glow Behind Card */}
            <div
              className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-cyan-500/20 via-transparent to-cyan-400/10 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-[#164A5C]">
              <img
                src={PROFILE.featuredProject}
                alt="GRADIANT — AI Study Assistant logo"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

              {/* Bottom Overlay Metadata */}
              <div className="absolute bottom-4 inset-x-4 p-4 rounded-xl bg-slate-950/75 backdrop-blur-md border border-white/10 text-white">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Currently Building
                    </p>
                    <p className="font-display font-semibold text-sm sm:text-base mt-0.5">
                      GRADIANT — AI Study Assistant
                    </p>
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                    FYP &apos;27
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
