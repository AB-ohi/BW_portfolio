"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, Eye, Download, ExternalLink, X, CalendarDays } from "lucide-react";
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

import certificate from "../../../public/certificate/certificate.jpg";
import py from "../../../public/certificate/py.jpg";
import Devops from "../../../public/certificate/DevOps.jpg";
import LLM from "../../../public/certificate/IntroductionToLLM.jpg";

const certificates = [
  {
    title: "Full Stack Web Development",
    issuer: "Programming Hero",
    date: "2023",
    pdf: "/certificate/certificate.pdf",
    image: certificate,
  },
  {
    title: "Python for Beginners",
    issuer: "Simplilearn",
    date: "2026",
    pdf: "/certificate/py.pdf",
    image: py,
  },
  {
    title: "Introduction to DevOps and DevSecOps",
    issuer: "Simplilearn",
    date: "2026",
    pdf: "/certificate/DevOps.pdf",
    image: Devops,
  },
  {
    title: "Introduction to Large Language Models",
    issuer: "Simplilearn",
    date: "2026",
    pdf: "/certificate/IntroductionToLLM.pdf",
    image: LLM,
  },
];

const pressBtn = (d = 6, b = 14) => ({
  initial: { boxShadow: raised(d, b) },
  whileHover: { y: -3 },
  whileTap: { scale: 0.95, y: 0, boxShadow: pressed(d - 1, b - 3) },
  transition: spring,
});

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]";

const Certificate = () => {
  const reduce = useReducedMotion();
  const [selectedCert, setSelectedCert] = useState(null);

  // Esc dile bondho + modal khola thakle scroll lock
  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e) => e.key === "Escape" && setSelectedCert(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedCert]);

  return (
    <section
      id="certificate"
      className="py-24 px-5 sm:px-8"
      style={{ fontFamily }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ type: "spring", stiffness: 90, damping: 18 }}
          className="text-center mb-14 sm:mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-4"
            style={{ color: C.ink }}
          >
            My Certificates
          </h2>
          <p className="text-lg" style={{ color: C.ink, opacity: 0.7 }}>
            Achievements I&apos;m proud of
          </p>
        </motion.div>

        {/* Cards */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-10">
          {certificates.map((cert, index) => (
            <motion.article
              key={cert.title}
              initial={reduce ? false : { opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 18,
                delay: index * 0.1,
              }}
              className="w-full max-w-sm rounded-[32px] p-5 sm:p-6 flex flex-col"
              style={{ background: clayBg, boxShadow: raised(12, 28) }}
            >
              {/* Preview: pressed-in well. Tap/click dutoi e modal khole */}
              <motion.button
                type="button"
                onClick={() => setSelectedCert(cert)}
                whileTap={{ scale: 0.98 }}
                transition={spring}
                aria-label={`View ${cert.title} certificate`}
                className={`group rounded-[24px] p-2 cursor-zoom-in ${focusRing}`}
                style={{ background: wellBg, boxShadow: pressed(5, 10) }}
              >
                <div
                  className="relative aspect-[4/3] rounded-[18px] overflow-hidden"
                  style={{ background: C.dark }}
                >
                  <Image
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    placeholder="blur"
                    sizes="(max-width: 640px) 90vw, 384px"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </motion.button>

              {/* Info */}
              <div className="mt-6 flex items-start gap-3">
                <span
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: wellBg, boxShadow: pressed(3, 6), color: C.purple }}
                >
                  <Award className="w-5 h-5" />
                </span>
                <div>
                  <h3
                    className="text-xl font-extrabold leading-tight"
                    style={{ color: C.ink }}
                  >
                    {cert.title}
                  </h3>
                  <p
                    className="mt-1 text-sm font-semibold"
                    style={{ color: C.purple }}
                  >
                    {cert.issuer}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
                  style={{ color: C.ink, background: wellBg, boxShadow: pressed(3, 6) }}
                >
                  <CalendarDays className="w-4 h-4" style={{ color: C.purple }} />
                  {cert.date}
                </span>

                {/* Hover er upor nirbhor na kore button always dekha jay (phone friendly) */}
                <motion.button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  {...pressBtn(5, 12)}
                  className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white cursor-pointer ${focusRing}`}
                  style={{ background: primaryBg }}
                >
                  <Eye className="w-4 h-4" />
                  View
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* ---------- Modal ---------- */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            key="cert-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 backdrop-blur-sm"
            style={{ background: "rgba(45, 34, 80, 0.5)" }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedCert.title}
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-[32px] p-4 sm:p-6"
              style={{ background: clayBg, boxShadow: raised(14, 32) }}
            >
              <motion.button
                type="button"
                aria-label="Close"
                onClick={() => setSelectedCert(null)}
                {...pressBtn(4, 8)}
                className={`absolute -top-3 -right-3 z-10 w-11 h-11 rounded-full flex items-center justify-center cursor-pointer ${focusRing}`}
                style={{ background: clayBg, color: C.purple }}
              >
                <X className="w-5 h-5" />
              </motion.button>

              <div className="pr-6 mb-4">
                <h3 className="text-xl sm:text-2xl font-extrabold" style={{ color: C.ink }}>
                  {selectedCert.title}
                </h3>
                <p className="text-sm font-semibold mt-1" style={{ color: C.purple }}>
                  {selectedCert.issuer} · {selectedCert.date}
                </p>
              </div>

              {/* Image dekhano hoy: phone e iframe diye PDF thik moto khole na, tai */}
              <div
                className="flex-1 min-h-0 overflow-auto rounded-[22px] p-2"
                style={{ background: wellBg, boxShadow: pressed(5, 10) }}
              >
                <Image
                  src={selectedCert.image}
                  alt={`${selectedCert.title} certificate`}
                  placeholder="blur"
                  sizes="(max-width: 768px) 95vw, 768px"
                  className="w-full h-auto rounded-2xl"
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-4">
                <motion.a
                  href={selectedCert.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...pressBtn()}
                  className={`flex items-center gap-2 rounded-full px-6 py-3 font-bold text-white ${focusRing}`}
                  style={{ background: primaryBg }}
                >
                  <ExternalLink className="w-4 h-4" />
                  Open PDF
                </motion.a>
                <motion.a
                  href={selectedCert.pdf}
                  download
                  {...pressBtn()}
                  className={`flex items-center gap-2 rounded-full px-6 py-3 font-bold ${focusRing}`}
                  style={{ background: clayBg, color: C.purple }}
                >
                  <Download className="w-4 h-4" />
                  Download
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificate;