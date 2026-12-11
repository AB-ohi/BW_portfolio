"use client";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Eye } from "lucide-react";
import {
  C,
  raised,
  pressed,
  clayBg,
  wellBg,
  primaryBg,
  spring,
  fontFamily,
} from "@/lib/clay";

const RESUME = "/resume/Ohi_(full-stack developer).pdf";

const skills = ["React", "Node.js", "JavaScript", "MongoDB", "Tailwind CSS", "Firebase", "Next.js"];

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "50+", label: "Projects Done" },
  { value: "30+", label: "Happy Clients" },
];

const About = () => {
  const reduce = useReducedMotion();

  // Scroll e dukhane ashe, upore gele abar ready hoy (ager moto replay)
  const slide = (from) => ({
    initial: reduce ? false : { opacity: 0, x: from },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: false, amount: 0.3 },
    transition: { type: "spring", stiffness: 70, damping: 18 },
  });

  const floatLoop = (dist, duration) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -dist, 0] },
          transition: { duration, repeat: Infinity, ease: "easeInOut" },
        };

  return (
    <section
      className="min-h-screen flex items-center justify-center py-24 px-6 sm:px-8 overflow-hidden"
      style={{ fontFamily }}
    >
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* ---------- Left: image in clay frame ---------- */}
        <motion.div {...slide(-80)} className="flex justify-center">
          <div className="relative">
            <motion.div
              whileHover={{ y: -6 }}
              transition={spring}
              className="rounded-[44px] p-4"
              style={{ background: clayBg, boxShadow: raised(14, 32) }}
            >
              <div
                className="rounded-[34px] p-2.5"
                style={{ background: wellBg, boxShadow: pressed(6, 12) }}
              >
                <img
                  className="w-72 h-72 sm:w-96 sm:h-96 rounded-[26px] object-cover"
                  src="https://i.ibb.co/pJLKq5X/back-Ground-2.png"
                  alt="Developer"
                />
              </div>
            </motion.div>

            {/* Floating clay accents */}
            <motion.div
              {...floatLoop(10, 5)}
              className="absolute -top-6 -right-6 w-20 h-20 rounded-full"
              style={{ background: primaryBg, boxShadow: raised(8, 16) }}
            />
            <motion.div
              {...floatLoop(8, 6.5)}
              className="absolute -bottom-5 -left-5 w-14 h-14 rounded-full"
              style={{ background: clayBg, boxShadow: raised(6, 12) }}
            />
          </div>
        </motion.div>

        {/* ---------- Right: content ---------- */}
        <motion.div {...slide(80)} className="space-y-7">
          <div className="space-y-3">
            <h2
              className="text-5xl sm:text-6xl font-extrabold tracking-tight"
              style={{ color: C.ink }}
            >
              About Me
            </h2>
            <p className="text-lg font-medium" style={{ color: C.darker }}>
              Get to know who is behind the code.
            </p>
          </div>

          <div
            className="space-y-4 text-lg leading-relaxed max-w-xl"
            style={{ color: C.ink, opacity: 0.78 }}
          >
            <p>
              Hi! I&apos;m a passionate{" "}
              <span className="font-bold" style={{ color: C.purple }}>
                Full Stack Developer
              </span>{" "}
              with expertise in building modern, scalable web applications. I specialize in
              creating seamless user experiences using cutting-edge technologies.
            </p>
            <p>
              With a strong foundation in both{" "}
              <span className="font-bold" style={{ color: C.purple }}>
                frontend
              </span>{" "}
              and{" "}
              <span className="font-bold" style={{ color: C.purple }}>
                backend
              </span>{" "}
              development, I transform complex problems into elegant, efficient solutions. My
              goal is to craft digital experiences that not only look great but perform
              exceptionally.
            </p>
            <p>
              I&apos;m constantly learning and adapting to new technologies, ensuring that every
              project I work on leverages the best tools and practices available. Let&apos;s
              build something amazing together!
            </p>
          </div>

          {/* Skills: pressed-in tags */}
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full px-4 py-2 text-sm font-semibold"
                style={{ color: C.purple, background: wellBg, boxShadow: pressed(3, 6) }}
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Resume buttons: realistic press */}
          <div className="flex flex-wrap gap-4 pt-1">
            <motion.a
              href={RESUME}
              download
              initial={{ boxShadow: raised(7, 16) }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96, y: 0, boxShadow: pressed(5, 10) }}
              transition={spring}
              className="flex items-center gap-2 rounded-full px-8 py-3.5 font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
              style={{ background: primaryBg }}
            >
              <Download className="w-5 h-5" />
              Download Resume
            </motion.a>

            <motion.a
              href={RESUME}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ boxShadow: raised(7, 16) }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96, y: 0, boxShadow: pressed(5, 10) }}
              transition={spring}
              className="flex items-center gap-2 rounded-full px-8 py-3.5 font-bold outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
              style={{ background: clayBg, color: C.purple }}
            >
              <Eye className="w-5 h-5" />
              View Resume
            </motion.a>
          </div>

          {/* Stats: raised clay tiles */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4 max-w-xl">
            {stats.map((s) => (
              <motion.div
                key={s.label}
                whileHover={{ y: -4 }}
                transition={spring}
                className="rounded-3xl px-3 py-5 text-center"
                style={{ background: clayBg, boxShadow: raised(7, 16) }}
              >
                <h3 className="text-3xl font-extrabold" style={{ color: C.purple }}>
                  {s.value}
                </h3>
                <p className="text-sm mt-1 font-medium" style={{ color: C.ink, opacity: 0.65 }}>
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;