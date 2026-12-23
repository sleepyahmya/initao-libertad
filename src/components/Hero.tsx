import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroBackground from "../../photos/bg.jpeg";
import { DESTINATION } from "@/data/content";

export function Hero({
  onExplore,
  onVisit,
}: {
  onExplore: () => void;
  onVisit: () => void;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  const backgroundY = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 80]);
  const backgroundScale = useTransform(scrollY, [0, 900], [1.06, reduce ? 1.06 : 1.22]);

  const contentY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -140]);
  const contentFade = useTransform(scrollY, [0, 520], [1, 0]);
  const veil = useTransform(scrollY, [0, 900], [0.76, 0.92]);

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
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover max-[768px]:object-[55%_50%]"
        />
      </motion.div>

      <motion.div
        style={{ opacity: veil }}
        className="hero-overlay pointer-events-none absolute inset-0"
      />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentFade }}
        className="relative z-10 mx-auto flex h-full w-full max-w-[720px] flex-col items-center justify-center px-5 text-center sm:px-8 min-[769px]:mx-0 min-[769px]:ml-[6vw] min-[769px]:items-start min-[769px]:px-0 min-[769px]:text-left"
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 text-[10px] font-semibold uppercase tracking-[0.48em] text-[#F2B84B] sm:text-[11px]"
        >
          A Coastal Mountain Destination
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="hero-title max-w-full text-balance text-center font-normal text-white min-[769px]:text-left"
        >
          {DESTINATION.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-serif text-2xl italic text-white drop-shadow-lg sm:text-[2rem]"
        >
          {DESTINATION.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-2xl text-sm leading-relaxed text-white/90 drop-shadow-md sm:text-base"
        >
          {DESTINATION.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4 min-[769px]:justify-start"
        >
          <button
            onClick={onExplore}
            className="group relative w-full max-w-[17rem] overflow-hidden rounded-full bg-[#D79A4D] px-9 py-3.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#123D43] shadow-lg shadow-[#123D43]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E4AD63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B84B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#123D43] active:translate-y-0 sm:w-auto sm:max-w-none sm:px-10"
          >
            <span className="relative z-10">Explore the Place</span>
            <span className="absolute inset-0 -translate-x-full bg-[#E8DCC7] transition-transform duration-500 group-hover:translate-x-0" />
          </button>
          <button
            onClick={onVisit}
            className="w-full max-w-[17rem] rounded-full border-2 border-white/90 bg-[#285B50]/25 px-9 py-3.5 text-[12px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_10px_30px_rgba(13,43,48,0.28)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#123D43] active:translate-y-0 sm:w-auto sm:max-w-none sm:px-10"
          >
            Plan a Visit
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