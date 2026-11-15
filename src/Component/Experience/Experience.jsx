"use client";
import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Briefcase, MapPin, ArrowUpRight, CalendarDays } from "lucide-react";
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

const experiences = [
  {
    role: "Full-Stack Developer",
    company: "Shuta",
    companyUrl: "https://shuta.site/",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    start: "Jan 2024",
    end: "Present",
    points: [
      "Built responsive UIs with React and Next.js",
      "Developed REST APIs with Node.js and Express",
      "Shipped a React Native (Expo) app to production",
      "🛠️ Something awesome is being built. Website coming soon!",
    ],
    stack: ["React", "Next.js", "Node.js", "Express", "MongoDB"],
  },
  {
    role: "Web Developer",
    company: "biddrup",
    companyUrl: "https://biddrup.com",
    location: "Remote · Khulna, Bangladesh",
    start: "Oct 2021",
    end: "Jan 2023",
    summary:
      "Worked in a remote team building MERN stack applications, with ffmpeg for video processing and Socket.IO for real-time features.",
    points: [
      "Built a video processing tool with ffmpeg, solving complex media-handling challenges across Node.js and React.js.",
      "Migrated static WordPress sites to dynamic MERN applications, adding proper data management and a better user experience.",
      "Improved reliability and performance through systematic debugging and targeted optimizations, recognized by teammates for the impact.",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Socket.IO", "ffmpeg"],
  },
];

// Component er bahire rakhlam, tai prottek render e notun kore toiri hoy na
function CompanyName({ name, url }) {
  const cls = "text-2xl sm:text-3xl font-extrabold leading-tight";

  if (!url) {
    return (
      <span className={cls} style={{ color: C.ink }}>
        {name}
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2.5 outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF] rounded-full"
    >
      <span
        className={`${cls} transition-colors duration-300 group-hover:text-[color:var(--c-purple)]`}
        style={{ color: C.ink }}
      >
        {name}
      </span>
      <span
        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        style={{ background: clayBg, boxShadow: raised(3, 6), color: C.purple }}
      >
        <ArrowUpRight className="w-4 h-4" />
      </span>
    </a>
  );
}

export default function Experience() {
  const reduce = useReducedMotion();
  const timelineRef = useRef(null);

  // Scroll korle timeline er line ta niche porjonto bhore jay
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 65%", "end 70%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section
      id="experience"
      className="py-24 px-5 sm:px-8 overflow-x-clip"
      style={{ fontFamily }}
    >
      <div className="max-w-4xl mx-auto">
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
            Work Experience
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: C.ink, opacity: 0.7 }}>
            Where I have worked and what I built along the way.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative pl-14 sm:pl-20">
          {/* Line: pressed-in groove, tar bhitore scroll progress fill */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[15px] sm:left-[23px] w-2.5 rounded-full overflow-hidden"
            style={{ background: wellBg, boxShadow: pressed(2, 4) }}
          >
            <motion.div
              className="w-full h-full origin-top rounded-full"
              style={{ background: primaryBg, scaleY: reduce ? 1 : fill }}
            />
          </div>

          <div className="space-y-10 sm:space-y-12">
            {experiences.map((exp, i) => {
              const isCurrent = exp.end === "Present";

              return (
                <div key={exp.company} className="relative">
                  {/* Node: line er upor raised round marker */}
                  <motion.div
                    initial={reduce ? false : { scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.15 }}
                    className="absolute -left-14 sm:-left-20 top-6 w-10 h-10 sm:w-14 sm:h-14 rounded-full flex items-center justify-center"
                    style={{
                      background: isCurrent ? primaryBg : clayBg,
                      boxShadow: raised(6, 12),
                      color: isCurrent ? C.onPrimary : C.purple,
                    }}
                  >
                    <Briefcase className="w-4 h-4 sm:w-6 sm:h-6" />
                  </motion.div>

                  {/* Card */}
                  <motion.article
                    initial={reduce ? false : { opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 100, damping: 18 }}
                    className="rounded-[28px] sm:rounded-[32px] p-5 sm:p-8"
                    style={{ background: clayBg, boxShadow: raised(12, 28) }}
                  >
                    <CompanyName name={exp.company} url={exp.companyUrl} />

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-lg sm:text-xl font-bold" style={{ color: C.purple }}>
                        {exp.role}
                      </h3>

                      {/* Date: pressed-in pill, current hole ekta pulse dot */}
                      <span
                        className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
                        style={{ color: C.ink, background: wellBg, boxShadow: pressed(3, 6) }}
                      >
                        {isCurrent ? (
                          <span className="relative flex w-2.5 h-2.5">
                            {!reduce && (
                              <motion.span
                                className="absolute inset-0 rounded-full"
                                style={{ background: C.purple }}
                                animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                                transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                              />
                            )}
                            <span
                              className="relative w-2.5 h-2.5 rounded-full"
                              style={{ background: C.purple }}
                            />
                          </span>
                        ) : (
                          <CalendarDays className="w-4 h-4" style={{ color: C.purple }} />
                        )}
                        {exp.start} - {exp.end}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                      {exp.location && (
                        <span
                          className="inline-flex items-center gap-1.5 font-medium"
                          style={{ color: C.ink, opacity: 0.65 }}
                        >
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </span>
                      )}
                      {exp.type && (
                        <span
                          className="rounded-full px-3 py-1 text-xs font-bold"
                          style={{ color: C.purple, background: wellBg, boxShadow: pressed(2, 4) }}
                        >
                          {exp.type}
                        </span>
                      )}
                    </div>

                    {exp.summary && (
                      <p
                        className="mt-5 leading-relaxed"
                        style={{ color: C.ink, opacity: 0.75 }}
                      >
                        {exp.summary}
                      </p>
                    )}

                    <ul className="mt-5 space-y-3">
                      {exp.points.map((p, j) => (
                        <li
                          key={j}
                          className="flex gap-3 leading-relaxed"
                          style={{ color: C.ink, opacity: 0.85 }}
                        >
                          <span
                            className="mt-2 w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ background: primaryBg, boxShadow: raised(2, 4) }}
                          />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-full px-3.5 py-1.5 text-xs font-bold"
                          style={{ color: C.purple, background: wellBg, boxShadow: pressed(2, 4) }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}