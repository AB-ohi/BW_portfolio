"use client";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Facebook, Github, Linkedin } from "lucide-react";
import { Link } from "react-scroll";
import {
  C,
  raised,
  pressed,
  clayBg,
  wellBg,
  primaryBg,
  spring,
  fontFamily,
} from "@/lib/clay.js"; 

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/ab.ohi.14", icon: Facebook },
  { label: "GitHub", href: "https://github.com/AB-ohi", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ohi-khan/", icon: Linkedin },
];

const nameWords = ["Abu", "Sime", "Khan", "Ohi"];

const Header = () => {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0.35 } },
  };
  const rise = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 20 } },
  };
  const wordRise = {
    hidden: reduce ? { y: 0 } : { y: "110%" },
    show: { y: 0, transition: { type: "spring", stiffness: 140, damping: 20 } },
  };

  return (
    <header
      className="min-h-screen flex items-center justify-center px-6 sm:px-8 pt-10 pb-16"
      style={{ fontFamily }}
    >
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-12 items-center">
       
        <div className="flex justify-center">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 16, delay: 0.2 }}
            className="relative mb-10"
          >
            {/* Outer raised card */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={spring}
              className="rounded-[40px] p-4"
              style={{ background: clayBg, boxShadow: raised(14, 32) }}
            >
              {/* Inner pressed-in well */}
              <div
                className="rounded-[30px] p-2.5"
                style={{ background: wellBg, boxShadow: pressed(6, 12) }}
              >
                <img
                  className="w-64 h-64 sm:w-80 sm:h-80 rounded-[22px] object-cover"
                  src="/profile_img/profilePicture.png"
                  alt="Abu Sime Khan Ohi"
                />
              </div>
            </motion.div>

            {/* Social buttons: always visible, raised clay */}
            <div
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-3 rounded-full px-4 py-3"
              style={{ background: clayBg, boxShadow: raised(8, 18) }}
            >
              {socials.map(({ label, href, icon: Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  initial={{ boxShadow: raised(4, 10) }}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.9, y: 0, boxShadow: pressed(3, 6) }}
                  transition={spring}
                  className="w-11 h-11 rounded-full flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
                  style={{ background: clayBg, color: C.purple }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ---------- Right: text ---------- */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-7 text-center md:text-left"
        >
          <div className="space-y-3">
            <motion.p variants={rise} className="text-lg font-medium" style={{ color: C.darker }}>
              Hello, I&apos;m
            </motion.p>

            {/* Name: word-by-word reveal */}
            <h1
              className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.05] flex flex-wrap justify-center md:justify-start gap-x-4"
              style={{ color: C.ink }}
            >
              {nameWords.map((w) => (
                <span key={w} className="overflow-hidden inline-block pb-1">
                  <motion.span variants={wordRise} className="inline-block">
                    {w}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Role: pressed-in tag */}
            <motion.div variants={rise} className="pt-1">
              <span
                className="inline-block rounded-full px-5 py-2 text-lg sm:text-xl font-bold"
                style={{ color: C.purple, background: wellBg, boxShadow: pressed(4, 8) }}
              >
                Full Stack Developer
              </span>
            </motion.div>
          </div>

          <motion.p
            variants={rise}
            className="text-lg leading-relaxed max-w-xl mx-auto md:mx-0"
            style={{ color: C.ink, opacity: 0.75 }}
          >
            I&apos;m a passionate developer specializing in creating beautiful and functional web
            applications. With expertise in modern technologies, I transform ideas into seamless
            digital experiences that users love.
          </motion.p>
          <motion.p
            variants={rise}
            className="text-lg leading-relaxed max-w-xl mx-auto md:mx-0"
            style={{ color: C.ink, opacity: 0.75 }}
          >
            I focus on building responsive, accessible, and performant applications using the latest
            frameworks and best practices. Let&apos;s collaborate and bring your vision to life!
          </motion.p>

          {/* Buttons: realistic press */}
          <motion.div variants={rise} className="flex flex-wrap gap-4 justify-center md:justify-start pt-2">
            <Link to="project" smooth duration={700} offset={-100} className="cursor-pointer">
              <motion.div
                initial={{ boxShadow: raised(7, 16) }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96, y: 0, boxShadow: pressed(5, 10) }}
                transition={spring}
                className="rounded-full px-8 py-3.5 font-bold text-white"
                style={{ background: primaryBg }}
              >
                View Projects
              </motion.div>
            </Link>
            <Link to="about" smooth duration={700} offset={-100} className="cursor-pointer">
              <motion.div
                initial={{ boxShadow: raised(7, 16) }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96, y: 0, boxShadow: pressed(5, 10) }}
                transition={spring}
                className="rounded-full px-8 py-3.5 font-bold"
                style={{ background: clayBg, color: C.purple }}
              >
                About Me
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
};

export default Header;