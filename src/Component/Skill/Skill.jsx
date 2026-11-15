"use client";
import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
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

import HTML_icon from "../../../public/logo_img/html.png";
import css_icon from "../../../public/logo_img/css.png";
import JavaScript_icon from "../../../public/logo_img/js.png";
import React_icon from "../../../public/logo_img/react.png";
import Express_icon from "../../../public/logo_img/Express.png";
import Node_icon from "../../../public/logo_img/node.png";
import mongoDB_icon from "../../../public/logo_img/mongoDB.png";
import Firebase_icon from "../../../public/logo_img/fireBase.png";
import Figma_icon from "../../../public/logo_img/figma.png";
import Next_icon from "../../../public/logo_img/next.png";

const skills = [
  { name: "HTML", percentage: 90, icon: HTML_icon },
  { name: "CSS", percentage: 80, icon: css_icon },
  { name: "JavaScript", percentage: 60, icon: JavaScript_icon },
  { name: "React", percentage: 70, icon: React_icon },
  { name: "Express.js", percentage: 70, icon: Express_icon },
  { name: "Node.js", percentage: 50, icon: Node_icon },
  { name: "MongoDB", percentage: 90, icon: mongoDB_icon },
  { name: "Firebase", percentage: 80, icon: Firebase_icon },
  { name: "Figma", percentage: 80, icon: Figma_icon },
  { name: "Next.js", percentage: 80, icon: Next_icon },
];

const Skills = () => {
  const reduce = useReducedMotion();

  return (
    <section
      className="min-h-screen flex items-center justify-center py-24 px-5 sm:px-8 overflow-hidden"
      style={{ fontFamily }}
    >
      <div className="max-w-6xl w-full">
        {/* ---------- Header ---------- */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ type: "spring", stiffness: 90, damping: 18 }}
          className="text-center mb-14 sm:mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-4"
            style={{ color: C.ink }}
          >
            My Skills
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: C.ink, opacity: 0.7 }}
          >
            Expertise in modern web technologies and tools
          </p>
        </motion.div>

        {/* ---------- Grid ---------- */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={reduce ? false : { opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.35 }}
              transition={{
                type: "spring",
                stiffness: 90,
                damping: 16,
                delay: (index % 5) * 0.07,
              }}
            >
              {/* Card: hover e uthe, tap/click e dhuke jay (phone + PC dutoi e kaj kore) */}
              <motion.div
                tabIndex={0}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.96, y: 0, boxShadow: pressed(6, 12) }}
                initial={{ boxShadow: raised(9, 20) }}
                transition={spring}
                className="rounded-[28px] p-4 sm:p-5 flex flex-col items-center outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF] cursor-pointer"
                style={{ background: clayBg }}
              >
                {/* Icon: pressed-in well, tar bhitore halka bhasha icon */}
                <div
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center"
                  style={{ background: wellBg, boxShadow: pressed(6, 12) }}
                >
                  <motion.div
                    animate={reduce ? undefined : { y: [0, -6, 0] }}
                    transition={{
                      duration: 3 + (index % 3),
                      delay: index * 0.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Image
                      src={skill.icon}
                      alt={skill.name}
                      className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
                    />
                  </motion.div>
                </div>

                <h3
                  className="mt-4 text-lg font-bold text-center"
                  style={{ color: C.ink }}
                >
                  {skill.name}
                </h3>

                {/* Percentage ekhon shob somoy dekha jay, hover lagbe na */}
                <div className="w-full mt-3">
                  <div
                    className="flex justify-end text-sm font-bold mb-1.5"
                    style={{ color: C.purple }}
                  >
                    {skill.percentage}%
                  </div>
                  <div
                    role="progressbar"
                    aria-label={`${skill.name} proficiency`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={skill.percentage}
                    className="h-3 rounded-full p-0.5"
                    style={{ background: wellBg, boxShadow: pressed(3, 6) }}
                  >
                    <motion.div
                      initial={reduce ? false : { width: "0%" }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: false, amount: 0.35 }}
                      transition={{
                        duration: 1.1,
                        ease: "easeOut",
                        delay: 0.3 + (index % 5) * 0.07,
                      }}
                      className="h-full rounded-full"
                      style={{ background: primaryBg }}
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;