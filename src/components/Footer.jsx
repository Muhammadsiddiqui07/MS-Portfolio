import { ArrowUp } from "lucide-react";
import { Link } from "react-scroll";
import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 dark:border-white/10 py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}. Built with React, Tailwind CSS &amp; Framer Motion.
        </p>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            LinkedIn
          </a>
          <Link
            to="home"
            smooth={true}
            duration={500}
            className="cursor-pointer inline-flex items-center gap-1 text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            Top
            <ArrowUp className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
