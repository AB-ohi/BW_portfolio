"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import AB_logo from "../../../public/logo_img/AB_logo.png";
import { C, raised, pressed, clayBg, wellBg, primaryBg } from "@/lib/clay";

const DURATION = 3; 

const IntroAnimation = ({ onComplete }) => {
  const [isAnimating, setIsAnimating] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
      if (onComplete) onComplete();
    }, DURATION * 1000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isAnimating) return null;

  return (
    <motion.div
      // 80% somoy porjonto dekha jabe, tarpor fade out
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: DURATION, times: [0, 0.82, 1], ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-12"
      style={{ background: `linear-gradient(145deg, var(--c-clay-1), var(--c-base) 55%, var(--c-well-1))` }}
    >
      {/* Clay medallion: pressed obosthay shuru, tarpor pop kore raised hoy */}
      <motion.div
        initial={
          reduce
            ? false
            : { scale: 0.75, opacity: 0, boxShadow: pressed(10, 20) }
        }
        animate={{ scale: 1, opacity: 1, boxShadow: raised(16, 36) }}
        transition={{ type: "spring", stiffness: 110, damping: 14, delay: 0.15 }}
        className="rounded-full p-5"
        style={{ background: clayBg }}
      >
        <div
          className="rounded-full p-5"
          style={{ background: wellBg, boxShadow: pressed(8, 16) }}
        >
          <Image
            src={AB_logo}
            alt="Logo"
            width={180}
            height={180}
            className="w-36 h-36 sm:w-44 sm:h-44 object-contain"
            priority
          />
        </div>
      </motion.div>

      {/* Progress: pressed-in track, ar tar bhitore lavender to purple fill */}
      <div
        className="w-56 sm:w-64 h-4 rounded-full p-1"
        style={{ background: wellBg, boxShadow: pressed(4, 8) }}
      >
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: DURATION * 0.85, ease: "easeInOut", delay: 0.2 }}
          className="h-full rounded-full"
          style={{ background: primaryBg }}
        />
      </div>
    </motion.div>
  );
};

export default IntroAnimation;