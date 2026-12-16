"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorMotion() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.5 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, input, select, textarea, label")
      );
      setHovering(isInteractive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <motion.div
        animate={{
          scale: hovering ? 1.7 : 1,
          opacity: hovering ? 0.95 : 0.75,
          rotate: [0, 360],
        }}
        transition={{
          scale: { duration: 0.2 },
          opacity: { duration: 0.2 },
          rotate: { duration: 6, repeat: Infinity, ease: "linear" },
        }}
        className="relative h-6 w-6 rounded-full bg-gradient-to-tr from-pink-500 via-violet-500 to-cyan-400 blur-[7px]"
      >
        <div className="absolute inset-1 rounded-full bg-gradient-to-bl from-amber-300 via-rose-400 to-indigo-500 opacity-80" />
      </motion.div>
    </motion.div>
  );
}
