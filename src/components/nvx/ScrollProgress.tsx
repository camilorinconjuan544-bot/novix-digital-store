"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import type { RefObject } from "react";

export function ScrollProgress({
  container,
}: {
  container: RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({ container });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[300] h-[3px] origin-left bg-[#1F3BE8]"
    />
  );
}
