"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Home, User, Wrench, ShieldCheck, Briefcase, Building2, X, Menu } from "lucide-react";
import { Link } from "react-scroll";
import {
  C,
  raised,
  pressed,
  clayBg,
  wellBg,
  spring,
  fontFamily,
} from "@/lib/clay";
import ThemeToggle from "@/Component/ThemeToggle/ThemeToggle";

const navItems = [
  { name: "Home", icon: Home, to: "home" },
  { name: "About Me", icon: User, to: "about" },
  { name: "Experience", icon: Building2, to: "experience" },
  { name: "My Skill", icon: Wrench, to: "skill" },
  { name: "Certificate", icon: ShieldCheck, to: "certificate" },
  { name: "My Project", icon: Briefcase, to: "project" },
];

const Navbar = () => {
  const [activeItem, setActiveItem] = useState("Home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Menu khola obosthay Esc dile bondho. Body scroll lock kori na, overlay er touch-none
  // diye pichoner page scroll thamano hoy (lock thakle phone e menu click e scroll atke jeto)
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const handleNavClick = (itemName) => {
    setActiveItem(itemName);
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* ---------- Floating clay pill navbar ---------- */}
      <motion.nav
        initial={reduceMotion ? false : { y: -120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.1 }}
        className="fixed top-3 sm:top-4 inset-x-0 mx-auto z-50 w-[calc(100%-1.5rem)] max-w-6xl"
        style={{ fontFamily }}
      >
        <motion.div
          animate={{
            boxShadow: scrolled ? raised(10, 26) : raised(7, 18),
            paddingTop: scrolled ? 8 : 12,
            paddingBottom: scrolled ? 8 : 12,
          }}
          transition={{ duration: 0.35 }}
          className="flex items-center justify-between gap-2 rounded-full px-4 sm:px-6"
          style={{ background: clayBg }}
        >
          {/* Logo: raised round button */}
          <motion.div
            whileHover={{ y: -2 }}
            whileTap={{ boxShadow: pressed(3, 6), scale: 0.95 }}
            initial={{ boxShadow: raised(4, 10) }}
            transition={spring}
            className="cursor-pointer rounded-full p-1.5 shrink-0"
            style={{ background: clayBg }}
          >
            <Link to="home" smooth duration={700} offset={-100} onClick={() => handleNavClick("Home")}>
              <img
                className="w-10 h-10 md:w-12 md:h-12 object-contain"
                src="https://i.ibb.co/JyLk2f0/logo.png"
                alt="Logo"
              />
            </Link>
          </motion.div>

          {/* ---------- Desktop navigation ---------- */}
          <ul className="hidden xl:flex items-center gap-1 list-none">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.name;

              return (
                <li key={item.name} className="relative">
                  <Link
                    to={item.to}
                    smooth
                    spy
                    duration={700}
                    offset={-100}
                    onSetActive={() => setActiveItem(item.name)}
                    onClick={() => handleNavClick(item.name)}
                    className="relative block cursor-pointer"
                  >
                    <motion.div
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.94 }}
                      transition={spring}
                      className="relative flex items-center gap-2 rounded-full px-3.5 py-2.5"
                    >
                      {/* Active: pressed-in pill, tab-er majhe slide kore */}
                      {isActive && (
                        <motion.span
                          layoutId="nav-pressed-pill"
                          transition={spring}
                          className="absolute inset-0 rounded-full"
                          style={{ background: wellBg, boxShadow: pressed(4, 8) }}
                        />
                      )}

                      <Icon
                        className="relative w-[18px] h-[18px] transition-colors duration-300"
                        style={{ color: isActive ? C.purple : C.darker }}
                      />
                      <span
                        className="relative text-sm font-semibold tracking-tight transition-colors duration-300"
                        style={{ color: isActive ? C.purple : C.ink }}
                      >
                        {item.name}
                      </span>
                    </motion.div>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Theme toggle: desktop e navbar e, mobile e drawer er bhitore */}
          <div className="hidden xl:block shrink-0">
            <ThemeToggle />
          </div>

          {/* ---------- Hamburger: realistic press button ---------- */}
          <motion.button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((v) => !v)}
            initial={{ boxShadow: raised(5, 12) }}
            animate={{ boxShadow: isMenuOpen ? pressed(4, 8) : raised(5, 12) }}
            whileTap={{ scale: 0.92, boxShadow: pressed(5, 10) }}
            whileHover={{ y: -1 }}
            transition={spring}
            className="xl:hidden w-11 h-11 rounded-full flex items-center justify-center cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
            style={{ background: clayBg, color: C.purple }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isMenuOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </motion.div>
      </motion.nav>

      {/* ---------- Mobile menu ---------- */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-40 xl:hidden backdrop-blur-sm touch-none overscroll-contain"
              style={{ background: "rgba(20, 14, 45, 0.45)" }}
            />

            {/* Drawer */}
            <motion.aside
              key="drawer"
              initial={{ x: "105%" }}
              animate={{ x: 0 }}
              exit={{ x: "105%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="fixed top-3 bottom-3 right-3 z-40 xl:hidden w-72 sm:w-80 max-w-[calc(100vw-1.5rem)] overscroll-contain rounded-[32px] pt-24 px-4 pb-5 flex flex-col overflow-y-auto"
              style={{
                background: clayBg,
                boxShadow: raised(12, 30),
                fontFamily,
              }}
            >
              <div className="px-3 mb-5">
                <h2 className="text-2xl font-extrabold tracking-tight" style={{ color: C.ink }}>
                  Navigation
                </h2>
                <p className="text-sm mt-1" style={{ color: C.darker }}>
                  Kothay jete chao?
                </p>
              </div>

              <ul className="flex flex-col gap-3">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = activeItem === item.name;

                  return (
                    <motion.li
                      key={item.name}
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + index * 0.06, ...spring }}
                    >
                      <Link
                        to={item.to}
                        smooth
                        duration={700}
                        offset={-100}
                        onClick={() => handleNavClick(item.name)}
                        className="block cursor-pointer"
                      >
                        <motion.div
                          initial={false}
                          animate={{ boxShadow: isActive ? pressed(4, 8) : raised(5, 12) }}
                          whileTap={{ scale: 0.97, boxShadow: pressed(5, 10) }}
                          transition={spring}
                          className="flex items-center gap-4 rounded-2xl p-3"
                          style={{ background: isActive ? wellBg : clayBg }}
                        >
                          <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center"
                            style={{
                              background: isActive
                                ? "linear-gradient(145deg, var(--c-primary-1), var(--c-primary-2))"
                                : C.base,
                              boxShadow: isActive ? "none" : raised(3, 6),
                            }}
                          >
                            <Icon
                              className="w-5 h-5"
                              style={{ color: isActive ? C.onPrimary : C.purple }}
                            />
                          </div>

                          <span
                            className="text-base font-semibold"
                            style={{ color: isActive ? C.purple : C.ink }}
                          >
                            {item.name}
                          </span>
                        </motion.div>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Theme: Light / System / Dark (labelled) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + navItems.length * 0.06, ...spring }}
                className="mt-auto pt-6"
              >
                <p className="px-3 mb-2 text-sm font-semibold" style={{ color: C.darker }}>
                  Theme
                </p>
                <ThemeToggle showLabels />
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;