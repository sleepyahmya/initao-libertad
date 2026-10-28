import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function CursorGlow() {
  const reduce = useReducedMotion();
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduce) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduce]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      animate={{ x: pos.x - 200, y: pos.y - 200 }}
      transition={{ type: "spring", stiffness: 60, damping: 20, mass: 0.6 }}
      className="pointer-events-none fixed left-0 top-0 z-[55] h-[400px] w-[400px] rounded-full bg-[#B99764]/10 blur-3xl"
    />
  );
}