"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function GuideSignal() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Magnetic cursor springs
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mql.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (reducedMotion || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 0 && dist < 220) {
        const factor = Math.max(0, 1 - dist / 220) * 14; // max 14px magnetic drift
        mouseX.set((dx / dist) * factor);
        mouseY.set((dy / dist) * factor);
      } else {
        mouseX.set(0);
        mouseY.set(0);
      }
    },
    [reducedMotion, mouseX, mouseY]
  );

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-10 right-10 z-40 pointer-events-none hidden sm:block"
      aria-hidden="true"
    >
      <motion.div
        style={{
          x: springX,
          y: springY,
        }}
        className="relative flex items-center justify-center"
      >
        <div className="w-2 h-2 rounded-full bg-[var(--color-primary)] opacity-45" />
      </motion.div>
    </div>
  );
}
