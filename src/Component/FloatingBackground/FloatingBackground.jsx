"use client";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { C } from "@/lib/clay";

// Har blob: size, starting position, color, ar slow floating path
// Blur filter na diye radial-gradient use korechi, mobile e onek halka cholbe
const blobs = [
  {
    size: 620,
    top: "-10%",
    left: "-8%",
    color: "var(--c-blob-1)",
    opacity: 0.55,
    x: [0, 120, -40, 0],
    y: [0, 80, 160, 0],
    duration: 28,
  },
  {
    size: 520,
    top: "35%",
    left: "62%",
    color: "var(--c-blob-2)",
    opacity: 0.28,
    x: [0, -140, 60, 0],
    y: [0, 90, -80, 0],
    duration: 34,
  },
  {
    size: 460,
    top: "62%",
    left: "-6%",
    color: "var(--c-blob-3)",
    opacity: 0.7,
    x: [0, 100, 20, 0],
    y: [0, -120, -40, 0],
    duration: 30,
  },
  {
    size: 380,
    top: "8%",
    left: "55%",
    color: "var(--c-blob-hi)",
    opacity: 0.8,
    x: [0, -80, 40, 0],
    y: [0, 70, 120, 0],
    duration: 24,
  },
  {
    size: 440,
    top: "78%",
    left: "55%",
    color: "var(--c-blob-1)",
    opacity: 0.4,
    x: [0, 90, -70, 0],
    y: [0, -60, 40, 0],
    duration: 38,
  },
];

const FloatingBackground = () => {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      style={{ background: C.base, transition: "background-color 0.4s ease" }}
    >
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full will-change-transform"
          style={{
            width: b.size,
            height: b.size,
            top: b.top,
            left: b.left,
            opacity: b.opacity,
            background: `radial-gradient(circle at 50% 50%, ${b.color} 0%, transparent 68%)`,
          }}
          animate={reduce ? undefined : { x: b.x, y: b.y, scale: [1, 1.12, 0.94, 1] }}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default FloatingBackground;