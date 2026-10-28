import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { DESTINATION, SOURCE_URL } from "@/data/content";
import type { SectionId } from "@/App";

const LINKS: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "explore", label: "Explore" },
  { id: "gallery", label: "Gallery" },
  { id: "land", label: "Land" },
  { id: "about", label: "About" },
  { id: "location", label: "Location" },
  { id: "contact", label: "Contact" },
];

export function Footer({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  const reduce = useReducedMotion();

  return (
    <footer className="relative overflow-hidden bg-[#0d2b30] text-[#E8DCC7]/70">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-[#B99764]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-[#285B50]/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B99764]/60 text-[#B99764]">
                <span className="font-serif text-base">C</span>
              </span>
              <span className="font-serif text-2xl tracking-wide text-[#F8F6F0]">
                {DESTINATION.name}
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#E8DCC7]/70">
              {DESTINATION.tagline} in western Misamis Oriental, protecting
              limestone forest and neighboring marine waters.
            </p>

            <div className="mt-7 flex gap-3">
              <a
                href={DESTINATION.contact.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[12px] font-semibold text-white/80 transition-all hover:-translate-y-0.5 hover:bg-[#B99764] hover:text-[#0d2b30]"
              >
                f
              </a>
              <a
                href={DESTINATION.contact.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[12px] font-semibold text-white/80 transition-all hover:-translate-y-0.5 hover:bg-[#B99764] hover:text-[#0d2b30]"
              >
                ig
              </a>
            </div>
          </div>

          {/* Explore links */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B99764]">
              Explore
            </h4>
            <ul className="mt-5 space-y-3">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => onNavigate(l.id)}
                    className="group inline-flex items-center gap-2 text-sm text-[#E8DCC7]/75 transition-colors hover:text-[#F8F6F0]"
                  >
                    <span className="h-px w-0 bg-[#B99764] transition-all duration-300 group-hover:w-4" />
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B99764]">
              Get in touch
            </h4>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={`tel:${DESTINATION.contact.phone}`}
                  className="group flex items-center gap-3 text-[#E8DCC7]/75 transition-colors hover:text-[#F8F6F0]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-[#B99764] transition-colors group-hover:bg-[#B99764]/20">
                    <Phone size={14} />
                  </span>
                  {DESTINATION.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${DESTINATION.contact.email}`}
                  className="group flex items-center gap-3 text-[#E8DCC7]/75 transition-colors hover:text-[#F8F6F0]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-[#B99764] transition-colors group-hover:bg-[#B99764]/20">
                    <Mail size={14} />
                  </span>
                  {DESTINATION.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-[#E8DCC7]/75">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-[#B99764]">
                  <MapPin size={14} />
                </span>
                {DESTINATION.contact.address}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs tracking-wide sm:flex-row">
          <span>
            © {new Date().getFullYear()} {DESTINATION.name} — Protected forest
            and coastal waters.
          </span>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href={SOURCE_URL}
              target="_blank"
              rel="noreferrer"
              className="text-[#E8DCC7]/70 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
            >
              Background information: Wikipedia
            </a>
            <motion.button
              onClick={() => onNavigate("home")}
              whileHover={reduce ? {} : { y: -3 }}
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8DCC7]/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              Back to top
              <ArrowUp
                size={13}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}