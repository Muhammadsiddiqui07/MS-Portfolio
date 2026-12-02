import { useState, useRef } from "react";
import emailjs from "emailjs-com";
import { motion } from "framer-motion";
import { Mail, Phone, Copy, Check, Send, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { EMAILJS_CONFIG, PROFILE } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";

export default function Contact() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // "success" | "error" | null
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in non-secure context
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    emailjs
      .sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        formRef.current,
        EMAILJS_CONFIG.publicKey
      )
      .then(
        () => {
          setStatus("success");
          setLoading(false);
          formRef.current.reset();
        },
        () => {
          setStatus("error");
          setLoading(false);
        }
      );
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/70 focus:border-cyan-500 transition-colors text-sm";

  return (
    <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together."
          description="Open to full-stack engineering roles, internships, and international freelance collaborations."
        />

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card with Copy */}
            <div className="rounded-2xl bg-white/80 dark:bg-white/[0.035] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 truncate block"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors shrink-0"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="rounded-2xl bg-white/80 dark:bg-white/[0.035] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl p-5 flex items-center gap-3.5 hover:border-cyan-500/40 transition-colors"
            >
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Phone / WhatsApp
                </p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  {PROFILE.phone}
                </p>
              </div>
            </a>

            {/* LinkedIn & GitHub */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-white/80 dark:bg-white/[0.035] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl p-5 hover:border-cyan-500/40 transition-colors group"
              >
                <div className="flex items-center justify-between text-slate-700 dark:text-slate-300 mb-3">
                  <FaLinkedin className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                  <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                  LinkedIn
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Connect professionally
                </p>
              </a>

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-white/80 dark:bg-white/[0.035] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl p-5 hover:border-cyan-500/40 transition-colors group"
              >
                <div className="flex items-center justify-between text-slate-700 dark:text-slate-300 mb-3">
                  <FaGithub className="w-5 h-5 text-slate-900 dark:text-white" />
                  <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                  GitHub
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Explore repositories
                </p>
              </a>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl bg-white/80 dark:bg-white/[0.035] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl p-6 sm:p-8"
          >
            <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="from_name"
                    className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="from_name"
                    type="text"
                    name="from_name"
                    placeholder="Alex Morgan"
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="from_email"
                    className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="from_email"
                    type="email"
                    name="from_email"
                    placeholder="alex@company.com"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows="5"
                  name="message"
                  placeholder="Tell me about the role, project scope, or timeline..."
                  required
                  className={inputClass}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <MagneticButton>
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-cyan-600 hover:bg-cyan-500 text-white dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300 transition-colors disabled:opacity-50"
                  >
                    {loading ? "Sending..." : "Send Message"}
                    <Send className="w-4 h-4" />
                  </button>
                </MagneticButton>

                {status === "success" && (
                  <p className="text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                    Message sent successfully. I&apos;ll reply shortly.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-xs sm:text-sm text-rose-600 dark:text-rose-400 font-medium">
                    Could not send message. Please email me directly.
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
