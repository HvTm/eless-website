"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin red reading-progress bar pinned to the top edge. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-right bg-sky shadow-[0_0_10px_rgb(25_211_255/0.7)]"
      aria-hidden="true"
    />
  );
}
