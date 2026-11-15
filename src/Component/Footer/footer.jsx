"use client";
import React, { useState, useEffect } from "react";
import {
  Facebook,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Heart,
  ArrowUp,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
} from "@/lib/clay";

const quickLinks = [
  { name: "Home", to: "home" },
  { name: "About Me", to: "about" },
  { name: "My Skills", to: "skill" },
  { name: "Projects", to: "project" },
];

const services = [
  "Web Development",
  "UI/UX Design",
  "Mobile App Development",
  "API Integration",
  "Consulting",
];

const socialLinks = [
  { name: "Facebook", icon: Facebook, url: "https://www.facebook.com/ab.ohi.14" },
  { name: "GitHub", icon: Github, url: "https://github.com/AB-ohi" },
  { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/ohi-khan/" },
];

// Duita modal er content ekhane, tai duplicate code lagbe na
const legal = {
  terms: {
    title: "Terms of Service",
    body: [
      "All content on this portfolio website, including projects, designs, and code samples, is the intellectual property of the owner.",
      "You may not copy, reproduce, or distribute any content without permission.",
      "This website is intended for showcasing personal work and professional skills only.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      "This portfolio website does not collect any personal data from visitors. Any information shared through contact forms (such as name or email) is used only for communication purposes and is not stored or shared with third parties.",
      "This site may use basic analytics tools to understand visitor interactions and improve user experience.",
    ],
  },
};

const Footer = () => {
  const [openModal, setOpenModal] = useState(null); // null | "terms" | "privacy"
  const reduce = useReducedMotion();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // Escape dile modal bondho
  useEffect(() => {
    if (!openModal) return;
    const onKey = (e) => e.key === "Escape" && setOpenModal(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openModal]);

  const pressBtn = (d = 5, b = 12) => ({
    initial: { boxShadow: raised(d, b) },
    whileHover: { y: -3 },
    whileTap: { scale: 0.92, y: 0, boxShadow: pressed(d - 1, b - 2) },
    transition: spring,
  });

  const heading = "text-lg font-bold mb-5";

  return (
    <footer
      className="relative mt-20 rounded-t-[48px]"
      style={{
        background: clayBg,
        boxShadow: `0px -12px 30px ${C.dark}, 0px -3px 10px ${C.light}`,
        color: C.ink,
        fontFamily,
      }}
    >
      {/* ---------- Legal modal ---------- */}
      <AnimatePresence>
        {openModal && (
          <motion.div
            key="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenModal(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 backdrop-blur-sm"
            style={{ background: "rgba(45, 34, 80, 0.4)" }}
          >
            {/* Centering wrapper e kora, tai scale animation e position nosto hoy na */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={legal[openModal].title}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-[32px] p-7 sm:p-9"
              style={{ background: clayBg, boxShadow: raised(14, 32) }}
            >
              <motion.button
                type="button"
                aria-label="Close"
                onClick={() => setOpenModal(null)}
                {...pressBtn(4, 8)}
                className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
                style={{ background: clayBg, color: C.purple }}
              >
                <X className="w-5 h-5" />
              </motion.button>

              <h2 className="text-2xl font-extrabold mb-5 pr-12" style={{ color: C.ink }}>
                {legal[openModal].title}
              </h2>

              <div
                className="space-y-4 text-[15px] leading-relaxed rounded-2xl p-5"
                style={{
                  color: C.ink,
                  background: wellBg,
                  boxShadow: pressed(4, 8),
                }}
              >
                {legal[openModal].body.map((p) => (
                  <p key={p} style={{ opacity: 0.8 }}>
                    {p}
                  </p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------- Scroll to top ---------- */}
      <motion.button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        {...pressBtn(8, 16)}
        className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full flex items-center justify-center text-white cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
        style={{ background: primaryBg }}
      >
        <ArrowUp className="w-6 h-6" />
      </motion.button>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div
                className="rounded-full p-1.5 shrink-0"
                style={{ background: clayBg, boxShadow: raised(4, 10) }}
              >
                <img
                  src="https://i.ibb.co/JyLk2f0/logo.png"
                  alt="Logo"
                  className="w-12 h-12 object-contain"
                />
              </div>
              <h3 className="text-xl font-extrabold leading-tight" style={{ color: C.ink }}>
                Abu Sime Khan Ohi
              </h3>
            </div>
            <p className="text-sm leading-relaxed" style={{ opacity: 0.72 }}>
              Full Stack Developer passionate about creating beautiful and functional web
              applications. Let&apos;s build something amazing together!
            </p>
            <div className="flex gap-3 pt-2">
              {socialLinks.map(({ name, icon: Icon, url }) => (
                <motion.a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  {...pressBtn(5, 12)}
                  className="w-11 h-11 rounded-full flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
                  style={{ background: clayBg, color: C.purple }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className={heading} style={{ color: C.ink }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    smooth
                    duration={700}
                    offset={-100}
                    className="inline-block cursor-pointer"
                  >
                    <motion.span
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.96 }}
                      transition={spring}
                      className="flex items-center gap-3 text-[15px] font-medium"
                      style={{ color: C.purple }}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: wellBg, boxShadow: pressed(1, 2) }}
                      />
                      {link.name}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services: shudhu list, click kora jay na */}
          <div>
            <h4 className={heading} style={{ color: C.ink }}>
              Services
            </h4>
            <ul className="space-y-3 text-[15px]" style={{ opacity: 0.8 }}>
              {services.map((s) => (
                <li key={s} className="flex items-center gap-3">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: primaryBg }}
                  />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={heading} style={{ color: C.ink }}>
              Get In Touch
            </h4>
            <ul className="space-y-4 text-[15px]">
              {[
                { icon: MapPin, text: "Dhaka, Bangladesh" },
                {
                  icon: Mail,
                  text: "ohikha63907@email.com",
                  href: "mailto:ohikha63907@email.com",
                  breakAll: true,
                },
                { icon: Phone, text: "+880 185 524 0429", href: "tel:+8801855240429" },
              ].map(({ icon: Icon, text, href, breakAll }) => (
                <li key={text} className="flex items-center gap-3">
                  <span
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: wellBg, boxShadow: pressed(3, 6), color: C.purple }}
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </span>
                  {href ? (
                    <a
                      href={href}
                      className={`font-medium ${breakAll ? "break-all" : ""}`}
                      style={{ color: C.ink, opacity: 0.85 }}
                    >
                      {text}
                    </a>
                  ) : (
                    <span className="font-medium" style={{ opacity: 0.85 }}>
                      {text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider: pressed groove */}
        <div
          className="h-1.5 rounded-full mb-8"
          style={{ background: wellBg, boxShadow: pressed(2, 4) }}
        />

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row justify-between items-center gap-5 text-sm"
          style={{ color: C.ink }}
        >
          <p style={{ opacity: 0.75 }}>
            © {new Date().getFullYear()}{" "}
            <span className="font-bold" style={{ color: C.purple }}>
              Abu Sime Khan Ohi
            </span>
            . All rights reserved.
          </p>

          <p className="flex items-center gap-1.5" style={{ opacity: 0.75 }}>
            Made with
            <motion.span
              animate={reduce ? undefined : { scale: [1, 1.2, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex"
            >
              <Heart className="w-4 h-4" style={{ color: C.purple, fill: C.purple }} />
            </motion.span>
            by
            <span className="font-bold" style={{ color: C.purple }}>
              Abu Sime Khan Ohi
            </span>
          </p>

          <div className="flex gap-3">
            {[
              { label: "Privacy Policy", key: "privacy" },
              { label: "Terms of Service", key: "terms" },
            ].map(({ label, key }) => (
              <motion.button
                key={key}
                type="button"
                onClick={() => setOpenModal(key)}
                {...pressBtn(4, 8)}
                className="rounded-full px-4 py-2 font-semibold cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
                style={{ background: clayBg, color: C.purple }}
              >
                {label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;