import { FaWhatsapp } from "react-icons/fa";
import { PROFILE } from "../data/portfolioData";

export default function WhatsAppButton() {
  return (
    <a
      href={PROFILE.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 p-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/25 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
    >
      <FaWhatsapp className="w-6 h-6" />
    </a>
  );
}
