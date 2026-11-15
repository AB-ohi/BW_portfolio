"use client";
import React, { useEffect, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { C, pressed, clayBg, wellBg } from "@/lib/clay";
const blobs = [
  { size: 620, top: "-10%", left: "-8%", color: "var(--c-blob-1)", opacity: 0.55, x: [0, 120, -40, 0], y: [0, 80, 160, 0], duration: 28 },
  { size: 520, top: "35%", left: "62%", color: "var(--c-blob-2)", opacity: 0.28, x: [0, -140, 60, 0], y: [0, 90, -80, 0], duration: 34 },
  { size: 460, top: "62%", left: "-6%", color: "var(--c-blob-3)", opacity: 0.7, x: [0, 100, 20, 0], y: [0, -120, -40, 0], duration: 30 },
  { size: 380, top: "8%", left: "55%", color: "var(--c-blob-hi)", opacity: 0.8, x: [0, -80, 40, 0], y: [0, 70, 120, 0], duration: 24 },
  { size: 440, top: "78%", left: "55%", color: "var(--c-blob-1)", opacity: 0.4, x: [0, 90, -70, 0], y: [0, -60, 40, 0], duration: 38 },
];

const objects = [
  { id: 1, type: "accent", size: 120, left: 7, top: 20, depth: 1.2, amp: 18, dur: 7, rot: 0, mobile: true },
  { id: 2, type: "ring", size: 150, left: 91, top: 14, depth: 0.6, amp: 14, dur: 9, rot: 0, mobile: true },
  { id: 3, type: "cube", size: 82, left: 94, top: 50, depth: 1.0, amp: 16, dur: 8, rot: 24, mobile: true },
  { id: 4, type: "pill", size: 56, left: 5, top: 64, depth: 0.8, amp: 12, dur: 10, rot: -28, mobile: true },
  { id: 5, type: "sphere", size: 62, left: 82, top: 80, depth: 1.5, amp: 20, dur: 6.5, rot: 0, mobile: true },
  { id: 6, type: "code", label: "</>", size: 78, left: 14, top: 86, depth: 1.1, amp: 14, dur: 8.5, rot: 0, mobile: false },
  { id: 7, type: "error",label: "Er", size: 72, left: 3, top: 42, depth: 1.4, amp: 16, dur: 7.5, rot: 0, mobile: true },
  { id: 8, type: "cube", size: 48, left: 72, top: 7, depth: 0.9, amp: 12, dur: 6, rot: -16, mobile: false },
  { id: 9, type: "code", label: "{ }", size: 66, left: 88, top: 68, depth: 0.7, amp: 15, dur: 9.5, rot: 0, mobile: false },
];

const clayShadow = (size, deg = 0) => {
  const d = size * 0.09;
  const b = size * 0.22;
  const r = (deg * Math.PI) / 180;
  const x = d * Math.cos(r) + d * Math.sin(r);
  const y = -d * Math.sin(r) + d * Math.cos(r);
  return `${x.toFixed(1)}px ${y.toFixed(1)}px ${b.toFixed(1)}px ${C.dark}, ${(-x).toFixed(1)}px ${(-y).toFixed(1)}px ${b.toFixed(1)}px ${C.light}`;
};

const ballBg = (accent) =>
  accent
    ? "radial-gradient(circle at 30% 28%, var(--c-primary-1), var(--c-primary-2) 78%)"
    : "radial-gradient(circle at 30% 28%, var(--c-clay-1), var(--c-clay-2) 78%)";

function Shape({ o, size, w, h }) {
  const base = { width: w, height: h };

  switch (o.type) {
    case "sphere":
    case "accent":
      return (
        <div
          className="rounded-full"
          style={{ ...base, background: ballBg(o.type === "accent"), boxShadow: clayShadow(size) }}
        />
      );
    case "code":
      return (
        <div
          className="rounded-full flex items-center justify-center font-extrabold"
          style={{
            ...base,
            background: ballBg(false),
            boxShadow: clayShadow(size),
            color: C.purple,
            fontSize: size * 0.3,
            letterSpacing: "-0.04em",
          }}
        >
          {o.label}
        </div>
      );
    case "ring":
      return (
        <div
          className="relative rounded-full"
          style={{ ...base, background: clayBg, boxShadow: clayShadow(size) }}
        >
          <div
            className="absolute rounded-full"
            style={{
              inset: "24%",
              background: wellBg,
              boxShadow: pressed(size * 0.05, size * 0.1),
            }}
          />
        </div>
      );
    case "cube":
      return (
        <div
          style={{
            ...base,
            borderRadius: "28%",
            background: clayBg,
            boxShadow: clayShadow(size, o.rot),
          }}
        />
      );
      case"error":
      return(
        <div
        className="rounded-full flex items-center justify-center font-extrabold"
          style={{
            ...base,
            background: ballBg(false),
            boxShadow: clayShadow(size),
            color: C.red,
            fontSize: size * 0.3,
            letterSpacing: "-0.04em",
          }}
        >
            {o.label}
        </div>
      );
    case "pill":
    default:
      return (
        <div
          className="rounded-full"
          style={{ ...base, background: clayBg, boxShadow: clayShadow(size, o.rot) }}
        />
      );
  }
}

function FloatingObject({ o, scale, prog, smx, smy, reduce }) {
  const size = o.size * scale;
  const w = o.type === "pill" ? size * 2.3 : size;
  const h = size;

  // Scroll korle upore soré (poreo bounded: page er progress 0..1), mouse nile ulto dike
  const y = useTransform([prog, smy], ([p, m]) => -p * o.depth * 300 + m * o.depth * 40);
  const x = useTransform(smx, (m) => m * o.depth * 60);

  return (
    <motion.div
      className="absolute will-change-transform"
      style={{
        left: `calc(${o.left}% - ${w / 2}px)`,
        top: `calc(${o.top}% - ${h / 2}px)`,
        width: w,
        height: h,
        x: reduce ? 0 : x,
        y: reduce ? 0 : y,
      }}
    >
      {/* Floating: ektu uthe-name ar ektu dole, alada alada gotite */}
      <motion.div
        style={{ rotate: o.rot }}
        animate={
          reduce
            ? undefined
            : { y: [0, -o.amp, 0], rotate: [o.rot, o.rot + 5, o.rot] }
        }
        transition={{
          duration: o.dur,
          delay: o.id * 0.35,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Shape o={o} size={size} w={w} h={h} />
      </motion.div>
    </motion.div>
  );
}

const FloatingBackground = () => {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Page er scroll progress (0..1) ar mouse position, shob object share kore
  const { scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.5 });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 18 });
  const smy = useSpring(my, { stiffness: 60, damping: 18 });

  // Object gulo shudhu client e render kori (screen size jana dorkar, hydration mismatch ranodar jonno)
  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Mouse depth: shudhu asol mouse e. Touch e hoy na, phone e scroll parallax kaj kore
  useEffect(() => {
    if (reduce) return;
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  const scale = isMobile ? 0.62 : 1;
  const visible = objects.filter((o) => !isMobile || o.mobile);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      style={{ background: C.base, transition: "background-color 0.4s ease" }}
    >
      {/* Layer 1: blobs */}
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
          transition={{ duration: b.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Layer 2: floating clay objects */}
      {mounted &&
        visible.map((o) => (
          <FloatingObject
            key={o.id}
            o={o}
            scale={scale}
            prog={prog}
            smx={smx}
            smy={smy}
            reduce={reduce}
          />
        ))}
    </div>
  );
};

export default FloatingBackground;