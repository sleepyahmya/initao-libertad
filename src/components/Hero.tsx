import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroBackground from "../../photos/background.webp";
import { DESTINATION } from "@/data/content";

export function Hero({
  onExplore,
  onLand,
}: {
  onExplore: () => void;
  onLand: () => void;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  const backgroundY = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 80]);
  const backgroundScale = useTransform(scrollY, [0, 900], [1.06, reduce ? 1.06 : 1.22]);

  const contentY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -140]);
  const contentFade = useTransform(scrollY, [0, 520], [1, 0]);
  const veil = useTransform(scrollY, [0, 900], [0.5, 0.88]);

  return (
    <section
      id="home"
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#0d2b30]"
    >
      <motion.div
        style={{ y: backgroundY, scale: backgroundScale }}
        className="absolute inset-0"
      >
        <img
          src={heroBackground}
          alt=""
          aria-hidden
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Atmospheric veil */}
      <motion.div
        style={{ opacity: veil }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0d2b30]/70 via-transparent to-[#0d2b30]"
      />

      {/* Floating light orbs for atmosphere */}
      {!reduce && (
        <>
          <motion.span
            aria-hidden
            animate={{ y: [0, -30, 0], opacity: [0.15, 0.4, 0.15] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute left-[12%] top-[30%] h-40 w-40 rounded-full bg-[#B99764]/20 blur-3xl"
          />
          <motion.span
            aria-hidden
            animate={{ y: [0, 40, 0], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute right-[16%] top-[45%] h-56 w-56 rounded-full bg-[#E8DCC7]/15 blur-3xl"
          />
        </>
      )}

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentFade }}
        className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-6 text-center lg:px-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 text-[11px] font-medium uppercase tracking-[0.45em] text-[#B99764]"
        >
          A Coastal Mountain Destination
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="hero-title whitespace-nowrap text-center leading-[0.9] text-white drop-shadow-2xl"
        >
          {DESTINATION.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-serif text-2xl italic text-[#E8DCC7] sm:text-3xl"
        >
          {DESTINATION.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base"
        >
          {DESTINATION.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={onExplore}
            className="group relative overflow-hidden rounded-full bg-[#B99764] px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0d2b30] shadow-lg shadow-[#B99764]/30 transition-transform duration-300 hover:-translate-y-0.5"
          >
            <span className="relative z-10">Explore the Place</span>
            <span className="absolute inset-0 -translate-x-full bg-[#E8DCC7] transition-transform duration-500 group-hover:translate-x-0" />
          </button>
          <button
            onClick={onLand}
            className="rounded-full border border-white/40 px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
          >
            Discover the Land
          </button>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={onExplore}
        aria-label="Scroll to explore"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/70 transition-colors hover:text-white"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={reduce ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.button>
    </section>
  );
}