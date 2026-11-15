"use client";
import React, { useEffect, useId, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Sun, Monitor, Moon } from "lucide-react";
import { C, raised, pressed, wellBg, primaryBg, spring } from "@/lib/clay";

const options = [
  { value: "light", label: "Light", icon: Sun },
  { value: "system", label: "System", icon: Monitor },
  { value: "dark", label: "Dark", icon: Moon },
];


export default function ThemeToggle({ showLabels = false }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const thumbId = useId();

  useEffect(() => setMounted(true), []);

  // Mount howar age Light dhori (server er default), tai hydration mismatch hoy na
  const current = mounted ? theme ?? "light" : "light";

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="flex items-center rounded-full p-1 gap-0.5"
      style={{ background: wellBg, boxShadow: pressed(3, 6) }}
    >
      {options.map(({ value, label, icon: Icon }) => {
        const active = current === value;

        return (
          <motion.button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`${label} theme`}
            title={`${label} theme`}
            onClick={() => setTheme(value)}
            whileTap={{ scale: 0.9 }}
            transition={spring}
            className={`relative flex items-center justify-center gap-2 rounded-full cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF] ${
              showLabels ? "h-10 flex-1 px-3" : "h-9 w-9"
            }`}
          >
            {/* Active thumb: raised pill, tab er majhe slide kore */}
            {active && (
              <motion.span
                layoutId={`theme-thumb-${thumbId}`}
                transition={spring}
                className="absolute inset-0 rounded-full"
                style={{ background: primaryBg, boxShadow: raised(3, 6) }}
              />
            )}
            <Icon
              className="relative w-[18px] h-[18px] transition-colors duration-300"
              style={{ color: active ? C.onPrimary : C.darker }}
            />
            {showLabels && (
              <span
                className="relative text-sm font-semibold transition-colors duration-300"
                style={{ color: active ? C.onPrimary : C.ink }}
              >
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}