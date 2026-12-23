import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, MapPin, Mail, Phone, X } from "lucide-react";
import {
  DESTINATION,
  GALLERY,
  HIGHLIGHTS,
  TIMELINE,
} from "@/data/content";
import { useDialogFocus } from "@/utils/dialog";
import welcomeImage from "../../photos/extra.jpg";
import gal2Image from "../../photos/gal2.jpg";
import gal3Image from "../../photos/gal3.jpg";
import aboutImage from "../../photos/about.jpg";
import tarsierImage from "../../photos/tarsier.jpg";

const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-4 inline-block text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B99764]">
      {children}
    </span>
  );
}

/* ---------------- WELCOME ---------------- */
export function Welcome() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 80, reduce ? 0 : -80]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);
  const secondaryPhotoPath = "/photos/welcome-secondary.jpg";
  const secondaryPhotoCaption =
    "Our team at the Initao-Libertad Protected Landscape and Seascape";

  return (
    <section
      id="welcome"
      className="relative overflow-hidden bg-[#F8F6F0] py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#285B50]/5 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <Reveal className="lg:col-span-5">
          <SectionLabel>Welcome</SectionLabel>
          <h2 className="font-serif text-4xl leading-tight text-[#123D43] sm:text-5xl">
            A place that asks you to slow down.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#285B50]">
            Walk beneath limestone forest, discover caves, and end your day
            beside the waters of Iligan Bay.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#123D43]/90">
            The protected area spans the municipalities of Initao and Libertad,
            bringing together limestone forest, caves, and adjacent marine
            waters along Iligan Bay.
          </p>

          <div className="mt-8 grid grid-cols-3 divide-x divide-[#B99764]/60 border-y border-[#B99764]/60">
            <div className="flex min-h-24 flex-col items-center justify-center px-1 py-4 text-center sm:px-3">
              <p className="font-serif text-3xl leading-none text-[#123D43] sm:text-4xl">
                1,300.78
              </p>
              <p className="mt-2 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.16em] text-[#285B50]/75 sm:text-[10px]">
                Hectares
              </p>
            </div>
            <div className="flex min-h-24 flex-col items-center justify-center px-1 py-4 text-center sm:px-3">
              <p className="font-serif text-3xl leading-none text-[#123D43] sm:text-4xl">
                2
              </p>
              <p className="mt-2 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.16em] text-[#285B50]/75 sm:text-[10px]">
                Municipalities
              </p>
            </div>
            <div className="flex min-h-24 flex-col items-center justify-center px-1 py-4 text-center sm:px-3">
              <p className="font-serif text-3xl leading-none text-[#123D43] sm:text-4xl">
                3
              </p>
              <p className="mt-2 whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.12em] text-[#285B50]/75 sm:text-[10px] sm:tracking-[0.16em]">
                Forest · Caves · Sea
              </p>
            </div>
          </div>

          <a
            href="#about"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#123D43]"
          >
            Learn more about the place
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </Reveal>

        <div ref={ref} className="relative lg:col-span-7">
          <motion.div
            style={{ y }}
            whileHover={reduce ? undefined : { scale: 1.03 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="overflow-hidden rounded-2xl shadow-2xl shadow-[#123D43]/20"
          >
            <motion.img
              style={{ scale }}
              src={welcomeImage}
              alt="Green trees surrounding a calm river"
              loading="lazy"
              className="h-[420px] w-full object-cover lg:h-[560px]"
            />
          </motion.div>

          <Reveal
            delay={0.16}
            className="absolute -bottom-6 -left-3 w-[42%] sm:-bottom-8 sm:-left-8 sm:w-[38%]"
          >
            <figure>
              <motion.img
                src={secondaryPhotoPath}
                alt="A closer view of the protected landscape"
                loading="lazy"
                whileHover={reduce ? undefined : { scale: 1.03 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="aspect-[4/3] w-full rounded-xl border-[6px] border-[#F8F6F0] object-cover shadow-xl shadow-[#123D43]/25 sm:border-8"
              />
              <figcaption className="mt-2 text-center text-[9px] uppercase tracking-[0.12em] text-[#285B50]/70 sm:text-[10px]">
                {secondaryPhotoCaption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- HIGHLIGHTS ---------------- */
export function Highlights() {
  const [selectedHighlight, setSelectedHighlight] =
    useState<(typeof HIGHLIGHTS)[number] | null>(null);
  const dialogCloseRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);

  const closeHighlight = useCallback(() => setSelectedHighlight(null), []);
  useDialogFocus({
    open: Boolean(selectedHighlight),
    containerRef: dialogRef,
    initialFocusRef: dialogCloseRef,
    onClose: closeHighlight,
  });

  return (
    <section id="explore" className="relative overflow-hidden bg-[#123D43] py-24 lg:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#B99764]/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionLabel>Explore the Highlights</SectionLabel>
          <h2 className="max-w-2xl font-serif text-4xl leading-tight text-white sm:text-5xl">
            Forest, caves, coast, and wildlife.
          </h2>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E8DCC7]/70">
            Established 2002
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {HIGHLIGHTS.map((h, i) => {
            const span = i < 2 ? "lg:col-span-3" : "lg:col-span-2";
            return (
              <Reveal key={h.id} delay={i * 0.08} className={span}>
                <button
                  onClick={() => setSelectedHighlight(h)}
                  aria-haspopup="dialog"
                  className="group relative block h-full w-full overflow-hidden rounded-2xl text-left shadow-xl shadow-[#0d2b30]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B99764]"
                >
                  <img
                    src={h.image}
                    srcSet={"srcSet" in h ? h.srcSet : undefined}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    alt={h.label}
                    loading="lazy"
                    className="h-[320px] w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d2b30] via-[#0d2b30]/55 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                    <h3 className="font-serif text-2xl text-white lg:text-3xl">
                      {h.label}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80">
                      {h.blurb}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B99764]">
                      Explore details
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {selectedHighlight && (
            <motion.div
              className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#0d2b30]/85 p-4 backdrop-blur-sm sm:p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(event) => {
                if (event.target === event.currentTarget) closeHighlight();
              }}
            >
              <motion.article
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="highlight-dialog-title"
                className="relative my-auto grid w-full max-w-4xl overflow-hidden rounded-2xl bg-[#F8F6F0] shadow-2xl md:grid-cols-2"
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.25 }}
              >
                <div className="relative min-h-56 md:min-h-[440px]">
                  <img
                    src={selectedHighlight.image}
                    alt={selectedHighlight.label}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="relative flex flex-col justify-center p-7 sm:p-10">
                  <button
                    ref={dialogCloseRef}
                    type="button"
                    onClick={closeHighlight}
                    aria-label="Close details"
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#123D43]/15 text-[#123D43] transition-colors hover:bg-[#123D43]/5"
                  >
                    <X size={18} />
                  </button>
                  <SectionLabel>Explore Initao–Libertad</SectionLabel>
                  <h3
                    id="highlight-dialog-title"
                    className="font-serif text-3xl leading-tight text-[#123D43] sm:text-4xl"
                  >
                    {selectedHighlight.label}
                  </h3>
                  <p className="mt-5 text-base leading-relaxed text-[#285B50]">
                    {selectedHighlight.details}
                  </p>
                  <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-[#285B50]/80">
                    <MapPin size={17} className="mt-0.5 shrink-0 text-[#B99764]" />
                    {selectedHighlight.location}
                  </p>
                </div>
              </motion.article>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}

/* ---------------- FEATURED GALLERY ---------------- */
export function FeaturedGallery({ onOpen }: { onOpen: (index: number) => void }) {
  const items = GALLERY.slice(0, 8);
  return (
    <section id="gallery" className="relative overflow-hidden bg-[#F8F6F0] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>Nature Gallery</SectionLabel>
            <h2 className="max-w-2xl font-serif text-4xl leading-tight text-[#123D43] sm:text-5xl">
              Wildlife, flowers, and the coast.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#285B50]/80">
              A closer look at the creatures and blooms that share this protected landscape.
            </p>
          </div>
          <button
            onClick={() => onOpen(0)}
            className="group inline-flex items-center gap-2 rounded-full border border-[#123D43]/25 px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#123D43] transition-colors hover:bg-[#123D43] hover:text-white"
          >
            Open full gallery
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </Reveal>

        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 lg:grid-cols-4 lg:auto-rows-[240px]">
          {items.map((m, i) => {
            const cls =
              i === 0 ? "col-span-2 row-span-2" : i === 3 ? "col-span-2" : "";
            return (
              <Reveal key={m.id} delay={i * 0.06} className={cls}>
                <button
                  onClick={() => onOpen(i)}
                  className="group relative h-full w-full overflow-hidden rounded-xl shadow-md shadow-[#123D43]/10"
                >
                  <img
                    src={m.src}
                    srcSet={"srcSet" in m ? m.srcSet : undefined}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                    alt={m.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d2b30]/95 via-[#0d2b30]/35 to-transparent opacity-100 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 p-4 opacity-100 transition-all duration-500 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    <p className="font-serif text-lg text-white">{m.title}</p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-14">
          <div className="relative overflow-hidden rounded-2xl shadow-2xl shadow-[#123D43]/20">
            <img
              src="/photos/coast-feature-placeholder.jpg"
              alt="Coastal landscape at Initao-Libertad"
              loading="lazy"
              className="h-[300px] w-full object-cover lg:h-[460px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d2b30]/80 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 lg:p-10">
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#B99764]">
                Featured View
              </p>
              <h3 className="mt-2 font-serif text-3xl text-white lg:text-4xl">
                A view of the coastline.
              </h3>
            </div>
          </div>
        </Reveal>

        <p className="mt-6 text-center text-[10px] uppercase tracking-[0.18em] text-[#285B50]/70">
          Photo credits: Add photographer names here.
        </p>
      </div>
    </section>
  );
}

/* ---------------- LAND SHOWCASE ---------------- */
export function LandShowcase() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -70, reduce ? 0 : 70]);
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 50, reduce ? 0 : -50]);

  return (
    <section id="land" className="relative overflow-hidden bg-[#285B50] py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#B99764]/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionLabel>Land & Surroundings</SectionLabel>
          <h2 className="max-w-2xl font-serif text-4xl leading-tight text-white sm:text-5xl">
            A limestone forest beside the sea.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E8DCC7]/85">
            The protected area preserves the old Initao National Park forest,
            locally called Lasang. Its landscape reaches from forested foothills
            to the northeastern entrance of Iligan Bay, with a rugged coast of
            cliffs and short sandy beaches.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <motion.div
              style={{ y }}
              className="overflow-hidden rounded-2xl shadow-2xl shadow-[#0d2b30]/40"
            >
              <img
                src={gal2Image}
                alt="Aerial view of forested land"
                loading="lazy"
                className="h-[420px] w-full object-cover transition-transform duration-[1.4s] hover:scale-105"
              />
            </motion.div>
          </Reveal>
          <div className="flex flex-col justify-center gap-6">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/10 lg:p-8">
                <h3 className="font-serif text-2xl text-white">Forest, caves & coastline</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E8DCC7]/80">
                  The source reports at least 30 caves in the park, four of
                  which were accessible to visitors. Access conditions may
                  change, so confirm with local park staff before visiting.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/10 lg:p-8">
                <h3 className="font-serif text-2xl text-white">Lasang Secret Adventure Park</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E8DCC7]/80">
                  The protected-area history describes a treetop boardwalk, hanging
                  bridges, a zipline, cave trails, and picnic facilities.
                  Check locally for current services and opening information.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div ref={ref} className="mt-6 overflow-hidden rounded-2xl">
          <motion.img
            style={{ x }}
            src={gal3Image}
            alt="Wide landscape view"
            loading="lazy"
            className="h-[320px] w-full object-cover lg:h-[420px]"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------------- STORY / ABOUT ---------------- */
export function Story() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#F8F6F0] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionLabel>About the Place</SectionLabel>
            <h2 className="font-serif text-4xl leading-tight text-[#123D43] sm:text-5xl">
              A protected place between forest and sea.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#285B50]">
              Established in 2002, Initao–Libertad Protected Landscape and
              Seascape covers 1,300.78 hectares in western Misamis Oriental.
              It protects the limestone forest known as Lasang together with
              neighboring marine waters.
            </p>
            <div className="mt-8 overflow-hidden rounded-2xl shadow-xl shadow-[#123D43]/10">
              <img
                src={tarsierImage}
                alt="Community path"
                loading="lazy"
                className="h-[280px] w-full object-cover transition-transform duration-[1.2s] hover:scale-105"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="relative border-l border-[#B99764]/40 pl-8">
              {TIMELINE.map((t, i) => (
                <Reveal key={i} delay={i * 0.1} className="relative pb-12 last:pb-0">
                  <span className="absolute -left-[41px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#B99764] bg-[#F8F6F0]" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B99764]">
                    {t.year}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[#123D43]">{t.title}</h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#285B50]/85">
                    {t.text}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- LOCATION ---------------- */
export function LocationSection() {
  return (
    <section id="location" className="bg-[#E8DCC7]/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionLabel>Location</SectionLabel>
          <h2 className="max-w-2xl font-serif text-4xl leading-tight text-[#123D43] sm:text-5xl">
            Where to find the place.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#123D43]/10 shadow-lg shadow-[#123D43]/5">
              <iframe
                title="Map search for Initao–Libertad Protected Landscape and Seascape"
                className="h-[380px] w-full lg:h-[460px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Initao-Libertad%20Protected%20Landscape%20and%20Seascape%2C%20Misamis%20Oriental&output=embed"
              />
            </div>
            <p className="mt-3 text-xs text-[#285B50]/70">
              The protected area includes portions of Tubigan in Initao and
              Gimaylan in Libertad, along the Iligan–Cagayan–Butuan Road.
            </p>
          </Reveal>

          <div className="flex flex-col gap-4 lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-[#123D43]/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md lg:p-8">
                <div className="flex items-center gap-3 text-[#123D43]">
                  <MapPin size={18} className="text-[#B99764]" />
                  <h3 className="font-serif text-xl">Address</h3>
                </div>
                <p className="mt-3 text-sm text-[#285B50]">
                  {DESTINATION.contact.address}
                </p>
                <p className="mt-1 text-xs text-[#285B50]/60">
                  Initao and Libertad, Misamis Oriental, Philippines.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="rounded-2xl border border-[#123D43]/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md lg:p-8">
                <h3 className="font-serif text-xl text-[#123D43]">Getting here</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#285B50]">
                  The park is about 27 km southwest of Laguindingan Airport and
                  59 km west of Cagayan de Oro. Confirm the route before travel.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.2} className="mt-10">
          <div className="rounded-2xl border border-[#123D43]/10 bg-white p-6 shadow-sm lg:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <SectionLabel>Plan Ahead</SectionLabel>
                <h3 className="font-serif text-2xl text-[#123D43]">
                  Check current visitor arrangements before you travel.
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#285B50]">
                  Opening hours, entrance fees, facility availability, and trail
                  access can change. Contact the protected-area team to confirm
                  current conditions. For your visit, bring drinking water, wear
                  footwear suitable for uneven ground, follow staff guidance,
                  and take your rubbish with you.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${DESTINATION.contact.phoneHref}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#123D43] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#285B50] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99764]"
                >
                  <Phone size={15} />
                  Call to confirm
                </a>
                <a
                  href={`mailto:${DESTINATION.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#123D43]/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#123D43] transition-colors hover:bg-[#123D43]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99764]"
                >
                  <Mail size={15} />
                  Email
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B99764] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#123D43] transition-colors hover:bg-[#D79A4D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99764]"
                >
                  Request visit details
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
export function Contact() {
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "sending" | "pending" | "success" | "error"
  >("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");
  const reduce = useReducedMotion();
  const testRecipient =
    import.meta.env.DEV && import.meta.env.VITE_FORMSUBMIT_RECIPIENT;
  const formRecipient =
    testRecipient || DESTINATION.contact.visitEmail;

  return (
    <section id="contact" className="relative overflow-hidden bg-[#123D43] py-24 lg:py-32">
      <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-[#B99764]/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <Reveal className="lg:col-span-5">
          <SectionLabel>Contact</SectionLabel>
          <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl">
            Plan your visit.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#E8DCC7]/80">
            Ask about opening arrangements, trail access, or your upcoming trip.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={`tel:${DESTINATION.contact.phoneHref}`}
              className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B99764]/20 text-[#B99764] transition-transform group-hover:scale-110">
                <Phone size={16} />
              </span>
              <span className="text-sm text-white/85">{DESTINATION.contact.phone}</span>
            </a>
            <a
              href={`mailto:${DESTINATION.contact.email}`}
              className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B99764]/20 text-[#B99764] transition-transform group-hover:scale-110">
                <Mail size={16} />
              </span>
              <span className="min-w-0 break-all text-sm text-white/85">
                {DESTINATION.contact.email}
              </span>
            </a>
            <div className="flex gap-3 pt-2">
              <a
                href={DESTINATION.contact.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[13px] font-semibold text-white/80 transition-all hover:-translate-y-0.5 hover:bg-[#B99764] hover:text-[#0d2b30]"
              >
                f
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-7">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-10">
            <h3 className="font-serif text-2xl text-white">Send a visit inquiry</h3>
            <p className="mt-2 text-xs text-[#E8DCC7]/70">
              {testRecipient
                ? "Local test mode: messages go to a test inbox through FormSubmit. Do not include sensitive information."
                : "Visit inquiries are sent to the protected-area team. Please do not include sensitive information."}
            </p>

            <form
              className="mt-6 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                if (submissionStatus === "sending") return;
                const form = e.currentTarget;
                const data = new FormData(form);
                const name = String(data.get("name") ?? "").trim();
                const email = String(data.get("email") ?? "").trim();
                const message = String(data.get("message") ?? "").trim();

                setSubmissionStatus("sending");
                setSubmissionMessage("");
                try {
                  const response = await fetch(
                    `https://formsubmit.co/ajax/${encodeURIComponent(formRecipient)}`,
                    {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                      },
                      body: JSON.stringify({
                        name,
                        email,
                        message,
                        visitDate: String(data.get("visitDate") ?? "").trim(),
                        visitors: String(data.get("visitors") ?? "").trim(),
                        inquiryType: "Visit inquiry",
                        _subject: testRecipient
                          ? "Initao-Libertad website form test"
                          : "Initao-Libertad visit inquiry",
                      }),
                    }
                  );
                  const result: unknown = await response.json();

                  if (!response.ok) {
                    throw new Error(`The form service returned an error (${response.status}).`);
                  }
                  if (
                    typeof result !== "object" ||
                    result === null ||
                    !("success" in result) ||
                    (result.success !== true && result.success !== "true")
                  ) {
                    const serviceMessage =
                      typeof result === "object" &&
                      result !== null &&
                      "message" in result &&
                      typeof result.message === "string"
                        ? result.message
                        : "The form service did not accept the message.";
                    if (serviceMessage.toLowerCase().includes("needs activation")) {
                      setSubmissionStatus("pending");
                      setSubmissionMessage(
                        "FormSubmit sent an activation link to the test inbox. Confirm it there, then submit this form again to test delivery."
                      );
                      return;
                    }
                    throw new Error(serviceMessage);
                  }

                  form.reset();
                  setSubmissionStatus("success");
                  setSubmissionMessage(
                    testRecipient
                      ? "The test request was accepted. Confirm FormSubmit's activation email in the test inbox before expecting delivery."
                      : "Your visit inquiry was accepted. The protected-area team will respond using the email address you provided."
                  );
                } catch (error) {
                  console.error("Inquiry form submission failed:", error);
                  setSubmissionStatus("error");
                  setSubmissionMessage(
                    error instanceof Error
                      ? `Could not send the inquiry: ${error.message}`
                      : "Could not send the inquiry. Please try again or email us directly."
                  );
                }
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  aria-label="Your name"
                  className="w-full rounded-lg border border-white/15 bg-[#0d2b30]/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#B99764] focus:outline-none"
                />
                <input
                  name="email"
                  required
                  type="email"
                  autoComplete="email"
                  placeholder="Email address"
                  aria-label="Email address"
                  className="w-full rounded-lg border border-white/15 bg-[#0d2b30]/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#B99764] focus:outline-none"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  name="visitDate"
                  type="date"
                  aria-label="Preferred visit date"
                  className="w-full rounded-lg border border-white/15 bg-[#0d2b30]/40 px-4 py-3 text-sm text-white focus:border-[#B99764] focus:outline-none"
                />
                <input
                  name="visitors"
                  type="number"
                  min="1"
                  inputMode="numeric"
                  placeholder="Number of visitors"
                  aria-label="Number of visitors"
                  className="w-full rounded-lg border border-white/15 bg-[#0d2b30]/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#B99764] focus:outline-none"
                />
              </div>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="What would you like to know?"
                aria-label="Inquiry message"
                className="w-full resize-none rounded-lg border border-white/15 bg-[#0d2b30]/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#B99764] focus:outline-none"
              />
              <button
                type="submit"
                disabled={submissionStatus === "sending"}
                className="group inline-flex items-center gap-2 rounded-full bg-[#B99764] px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0d2b30] transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submissionStatus === "sending" ? "Sending..." : "Send visit inquiry"}
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              {submissionMessage && (
                <motion.p
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-[#E8DCC7]/80"
                  role={submissionStatus === "error" ? "alert" : "status"}
                  aria-live={submissionStatus === "error" ? "assertive" : "polite"}
                >
                  {submissionMessage}
                </motion.p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- CLOSING ---------------- */
export function Closing({ onExplore }: { onExplore: () => void }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -70, reduce ? 0 : 70]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1, 1.12]);

  return (
    <section ref={ref} className="relative overflow-hidden">
      <motion.img
        style={{ y, scale }}
        src={aboutImage}
        alt="Landscape at dusk"
        loading="lazy"
        className="h-[560px] w-full object-cover lg:h-[680px]"
      />
      <div className="absolute inset-0 bg-[#0d2b30]/65" />
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <Reveal className="max-w-3xl text-center">
          <p className="text-[11px] uppercase tracking-[0.4em] text-[#B99764]">
            Until you arrive
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-white sm:text-6xl">
            Some places are better seen than described.
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onExplore}
              className="rounded-full bg-[#B99764] px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0d2b30] shadow-lg shadow-[#B99764]/30 transition-transform duration-300 hover:-translate-y-0.5"
            >
              Explore the Place
            </button>
            <a
              href="#contact"
              className="rounded-full border border-white/40 px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10"
            >
              Contact the Owners
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- GALLERY VIEWER ---------------- */
export function GalleryViewer({
  index,
  onClose,
  onIndexChange,
}: {
  index: number;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const current = GALLERY[index] ?? GALLERY[0];

  const next = useCallback(
    () => onIndexChange((index + 1) % GALLERY.length),
    [index, onIndexChange]
  );
  const prev = useCallback(
    () => onIndexChange((index - 1 + GALLERY.length) % GALLERY.length),
    [index, onIndexChange]
  );

  useDialogFocus({
    open: true,
    containerRef: dialogRef,
    initialFocusRef: closeRef,
    onClose,
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [next, prev]);

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col bg-[#0d2b30]/97 backdrop-blur-md"
    >
      <div className="flex justify-end border-b border-white/10 px-6 py-4">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="rounded-full border border-white/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99764]"
        >
          Close
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 lg:p-10">
        <button
          onClick={prev}
          aria-label="Previous image"
          className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99764] lg:left-8"
        >
          ‹
        </button>

        <motion.img
          key={current.id}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          src={current.src}
          alt={current.title}
          className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
        />

        <button
          onClick={next}
          aria-label="Next image"
          className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99764] lg:right-8"
        >
          ›
        </button>
      </div>

      <div className="border-t border-white/10 px-6 py-5 text-center">
        <p className="font-serif text-xl text-white">{current.title}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#B99764]">
          {current.location} · {current.category}
        </p>
        <p className="mx-auto mt-2 max-w-xl text-xs text-white/55">
          {current.caption}
        </p>
      </div>
    </motion.div>
  );
}