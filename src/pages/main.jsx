import { useTheme } from "../hooks/useTheme";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

export default function MainPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070B12] dark:text-slate-100 transition-colors duration-300 overflow-x-hidden">
      {/* Lightweight atmospheric backdrop (pure CSS, GPU-composited) */}
      <div
        className="pointer-events-none fixed inset-0 -z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-80" />
        <div className="absolute inset-0 bg-noise" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-cyan-500/15 dark:bg-cyan-500/12 blur-[120px]" />
        <div className="absolute top-[45%] -right-40 w-[520px] h-[420px] rounded-full bg-sky-500/10 dark:bg-cyan-400/[0.06] blur-[130px]" />
      </div>

      <div className="relative z-10">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>

      <WhatsAppButton />
    </div>
  );
}
