"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorDot() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[350] hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C8552F] lg:block"
        style={{ left: sx, top: sy }}
      />
      <motion.div
        className="pointer-events-none fixed z-[350] hidden h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#1F3BE8]/40 lg:block"
        style={{ left: sx, top: sy }}
      />
    </>
  );
}
