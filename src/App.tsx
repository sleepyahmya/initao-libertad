import { useCallback, useState, useEffect } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Welcome } from "@/components/Welcome";
import { Highlights } from "@/components/Highlights";
import { FeaturedGallery } from "@/components/FeaturedGallery";
import { LandShowcase } from "@/components/LandShowcase";
import { Story } from "@/components/Story";
import { LocationSection } from "@/components/LocationSection";
import { Contact } from "@/components/Contact";
import { Closing } from "@/components/Closing";
import { GalleryViewer } from "@/components/GalleryViewer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CursorGlow } from "@/components/CursorGlow";
import { Footer } from "@/components/Footer";

export type SectionId =
  | "home"
  | "explore"
  | "gallery"
  | "land"
  | "about"
  | "location"
  | "contact";

export default function App() {
  const [active, setActive] = useState<SectionId>("home");
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const ids: SectionId[] = [
      "home",
      "explore",
      "gallery",
      "land",
      "about",
      "location",
      "contact",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id as SectionId);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: SectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const openViewer = (index: number) => {
    setViewerIndex(index);
    setViewerOpen(true);
  };

  const closeViewer = useCallback(() => setViewerOpen(false), []);

  return (
    <div className="relative min-h-screen bg-[#F8F6F0] text-[#123D43] antialiased selection:bg-[#B99764]/30">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#123D43] shadow-xl focus:translate-y-0"
      >
        Skip to main content
      </a>
      <ScrollProgress />
      <CursorGlow />
      <Navbar active={active} onNavigate={scrollTo} />

      <main id="main-content">
        <Hero
          onExplore={() => scrollTo("explore")}
          onVisit={() => scrollTo("location")}
        />
        <Welcome />
        <Highlights />
        <FeaturedGallery onOpen={openViewer} />
        <LandShowcase />
        <Story />
        <LocationSection />
        <Contact />
        <Closing onExplore={() => scrollTo("explore")} />
      </main>

      <Footer onNavigate={scrollTo} />

      <AnimatePresence>
        {viewerOpen && (
          <GalleryViewer
            index={viewerIndex}
            onClose={closeViewer}
            onIndexChange={setViewerIndex}
          />
        )}
      </AnimatePresence>
    </div>
  );
}