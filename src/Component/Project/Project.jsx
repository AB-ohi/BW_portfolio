"use client";
import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Github,
  ExternalLink,
  Code2,
  Image as ImageIcon,
  ChevronDown,
  X,
} from "lucide-react";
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

const projects = [
  {
    id: 1,
    title: "Multi-vendor Shopping Site",
    description:
      "This is a multivendor eCommerce website where I can sell my own clothing products and also manage my physical shop. At the same time, other users can join the platform and create their own shops through the Dokan section. Basically, it's a shared marketplace system where multiple sellers can grow together.",
    technologies: ["React", "Vanilla CSS", "JavaScript"],
    githubLink: "https://github.com/AB-ohi/krist-shop",
    liveLink: "https://shuta.netlify.app/",
    components: [
      "https://i.ibb.co.com/RGXs3jnn/screencapture-localhost-5173-2026-04-22-15-47-00.png",
      "https://i.ibb.co.com/DgPZ7BZY/screencapture-localhost-5173-shop-women-2026-04-22-15-48-26.png",
      "https://i.ibb.co.com/xKJf48xS/screencapture-localhost-5173-shop-2026-04-22-15-47-50.png",
      "https://i.ibb.co.com/mC3m978y/screencapture-localhost-5173-detail-68413152428864def49352a6-2026-04-22-15-49-10.png",
    ],
  },
  {
    id: 2,
    title: "Music school",
    description:
      "🎵 An interactive music school management web application that enables students and instructors to connect seamlessly. Features include class scheduling, student enrollment, instructor dashboards, performance tracking integration. The platform also provides an intuitive admin panel for managing courses, users, and events efficiently.",
    technologies: ["React", "Firebase", "Tailwind", "Node.js"],
    githubLink: "https://github.com/AB-ohi/college-client.git",
    liveLink: "https://summer-camp-school-dabec.web.app/",
    components: [
      "https://res.cloudinary.com/dykdxxnxb/image/upload/v1796565600/screencapture-summer-camp-school-dabec-web-app-2026-12-06-19_48_54_nzdhgt.png",
      "https://res.cloudinary.com/dykdxxnxb/image/upload/v1796565729/screencapture-summer-camp-school-dabec-web-app-instructors-2026-12-06-20_01_48_boupsl.png",
      "https://res.cloudinary.com/dykdxxnxb/image/upload/v1796565804/screencapture-summer-camp-school-dabec-web-app-dashboard-manageUsers-2026-12-06-20_03_10_w2w3r8.png",
      "https://res.cloudinary.com/dykdxxnxb/image/upload/v1796565903/screencapture-summer-camp-school-dabec-web-app-login-2026-12-06-20_04_53_xr544p.png",
    ],
  },
  {
    id: 3,
    title: "Toy Marketplace",
    description:
      "A fully functional web application where sellers can add and sell toys online. Users can browse different toy categories, view detailed information, and manage their listings efficiently. The project uses Firebase Authentication for secure user login and registration, and it’s built entirely with reusable React components to ensure a fast, smooth, and responsive user experience.",
    technologies: ["React", "Express", "MongoDB", "Node.js"],
    githubLink: "https://github.com/AB-ohi/Toy-Marketplace-cliend.git",
    liveLink: "https://toy-marketplace-ac51d.web.app",
    components: [
      "https://res.cloudinary.com/dykdxxnxb/image/upload/v1796663809/screencapture-toy-marketplace-ac51d-web-app-2026-12-07-23_04_17_ug8ttu.png",
      "https://res.cloudinary.com/dykdxxnxb/image/upload/v1796663778/screencapture-toy-marketplace-ac51d-web-app-dashboard-2026-12-07-23_15_56_f1nsms.png ",
      "https://res.cloudinary.com/dykdxxnxb/image/upload/v1796663899/screencapture-toy-marketplace-ac51d-web-app-dashboard-add-toy-2026-12-07-23_16_41_oamrmc.png",
      "https://res.cloudinary.com/dykdxxnxb/image/upload/v1796663972/screencapture-toy-marketplace-ac51d-web-app-singUp-2026-12-07-23_19_24_bhgjzu.png",
    ],
  },
  {
    id: 4,
    title: "Team Project",
    description:
      "Infonexus is a collaborative web platform where users can share and explore innovative business ideas. It allows people to post their startup concepts, receive feedback, and connect with others who share similar interests. The website is designed to encourage creativity and teamwork, helping individuals turn their ideas into potential opportunities through community interaction and support. Built with modern web technologies, Infonexus ensures a smooth, responsive, and engaging user experience.",
    technologies: ["Next.js", "Figma", "Firebase", "Tailwind"],
    githubLink: "https://github.com/itsrazib1/infonexus.git",
    liveLink: "https://infonexus.netlify.app/",
    components: [
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=400&h=300&fit=crop",
    ],
  },
];

/* Lazy image: viewport e ashle load hoy, load hole fade in kore.
   Load howar age clay placeholder dekha jay, tai layout jump hoy na. */
const FadeImg = ({ src, alt, className = "" }) => {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    // cache theke ashle onLoad age fire hoye jay, tai ekhane check
    if (ref.current?.complete) setLoaded(true);
  }, []);

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={`${className} transition-opacity duration-500 ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
};

const pressBtn = (d = 6, b = 14) => ({
  initial: { boxShadow: raised(d, b) },
  whileHover: { y: -3 },
  whileTap: { scale: 0.95, y: 0, boxShadow: pressed(d - 1, b - 3) },
  transition: spring,
});

const ProjectCard = ({ project, index, onPreview, reduce }) => {
  const [open, setOpen] = useState(false);
  const cover = project.components[0];

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      // once: true, tai scroll korle bar bar re-animate hoy na (halka thake)
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 90, damping: 18, delay: (index % 2) * 0.1 }}
      className="rounded-[32px] p-5 sm:p-6 flex flex-col"
      style={{ background: clayBg, boxShadow: raised(12, 28) }}
    >
      {/* Cover: pressed-in well, click korle boro kore dekha jay */}
      <motion.button
        type="button"
        onClick={() => onPreview(cover, project.title)}
        whileTap={{ scale: 0.98 }}
        transition={spring}
        aria-label={`Preview ${project.title}`}
        className="rounded-[24px] p-2 cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
        style={{ background: wellBg, boxShadow: pressed(5, 10) }}
      >
        <div
          className="relative aspect-video rounded-[18px] overflow-hidden"
          style={{ background: C.dark }}
        >
          <motion.div
            className="w-full h-full"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <FadeImg
              src={cover}
              alt={`${project.title} preview`}
              className="w-full h-full object-cover object-top"
            />
          </motion.div>
        </div>
      </motion.button>

      {/* Title */}
      <div className="flex items-center gap-3 mt-6 mb-3">
        <span
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
          style={{ background: wellBg, boxShadow: pressed(3, 6), color: C.purple }}
        >
          <Code2 className="w-5 h-5" />
        </span>
        <h3 className="text-2xl font-extrabold leading-tight" style={{ color: C.ink }}>
          {project.title}
        </h3>
      </div>

      <p className="text-base leading-relaxed mb-5" style={{ color: C.ink, opacity: 0.75 }}>
        {project.description}
      </p>

      {/* Tech tags: pressed-in */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full px-3.5 py-1.5 text-xs font-bold"
            style={{ color: C.purple, background: wellBg, boxShadow: pressed(2, 4) }}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Screenshots toggle (hover na, click/tap: phone e o kaj kore) */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        {...pressBtn(5, 12)}
        className="self-start flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
        style={{ background: clayBg, color: C.purple }}
      >
        <ImageIcon className="w-4 h-4" />
        Screenshots ({project.components.length})
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={spring} className="flex">
          <ChevronDown className="w-4 h-4" />
        </motion.span>
      </motion.button>

      {/* Gallery: shudhu khola hole mount hoy, tai image gulo tokhon-i load hoy */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="gallery"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-3 pt-5">
              {project.components.map((img, i) => (
                <motion.button
                  key={img}
                  type="button"
                  onClick={() => onPreview(img, `${project.title} screenshot ${i + 1}`)}
                  initial={reduce ? false : { opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20, delay: i * 0.07 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-2xl p-1.5 cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
                  style={{ background: wellBg, boxShadow: pressed(3, 6) }}
                >
                  <div
                    className="aspect-video rounded-xl overflow-hidden"
                    style={{ background: C.dark }}
                  >
                    <FadeImg
                      src={img}
                      alt={`${project.title} screenshot ${i + 1}`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Links */}
      <div className="mt-auto pt-7 flex flex-wrap gap-4">
        {project.githubLink || project.liveLink ? (
          <>
            {project.githubLink && (
              <motion.a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                {...pressBtn()}
                className="flex items-center gap-2 rounded-full px-6 py-3 font-bold outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
                style={{ background: clayBg, color: C.purple }}
              >
                <Github className="w-4 h-4" />
                GitHub
              </motion.a>
            )}
            {project.liveLink && (
              <motion.a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                {...pressBtn()}
                className="flex items-center gap-2 rounded-full px-6 py-3 font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
                style={{ background: primaryBg }}
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </motion.a>
            )}
          </>
        ) : (
          <p
            className="rounded-2xl px-4 py-3 text-sm font-medium"
            style={{ color: C.purple, background: wellBg, boxShadow: pressed(3, 6) }}
          >
            🚧 This project is under development. Live demo coming soon.
          </p>
        )}
      </div>
    </motion.article>
  );
};

const Project = () => {
  const reduce = useReducedMotion();
  const [preview, setPreview] = useState(null); // { src, alt } | null

  const openPreview = (src, alt) => setPreview({ src, alt });

  // Esc dile lightbox bondho + scroll lock
  useEffect(() => {
    if (!preview) return;
    const onKey = (e) => e.key === "Escape" && setPreview(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [preview]);

  return (
    <section
      className="min-h-screen flex items-center justify-center py-24 px-5 sm:px-8"
      style={{ fontFamily }}
    >
      <div className="max-w-6xl w-full">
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
            Featured Projects
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: C.ink, opacity: 0.7 }}>
            A few things I have built. Tap a screenshot to see it in full size.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onPreview={openPreview}
              reduce={reduce}
            />
          ))}
        </div>
      </div>

      {/* ---------- Lightbox ---------- */}
      <AnimatePresence>
        {preview && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 backdrop-blur-sm"
            style={{ background: "rgba(45, 34, 80, 0.55)" }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={preview.alt}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-[32px] p-3 sm:p-4"
              style={{ background: clayBg, boxShadow: raised(14, 32) }}
            >
              <motion.button
                type="button"
                aria-label="Close preview"
                onClick={() => setPreview(null)}
                {...pressBtn(4, 8)}
                className="absolute -top-3 -right-3 z-10 w-11 h-11 rounded-full flex items-center justify-center cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
                style={{ background: clayBg, color: C.purple }}
              >
                <X className="w-5 h-5" />
              </motion.button>

              {/* Full-page screenshot lomba hoy, tai bhitore scroll kore dekha jay */}
              <div
                className="max-h-[80vh] overflow-y-auto rounded-[22px] p-2"
                style={{ background: wellBg, boxShadow: pressed(5, 10) }}
              >
                <img
                  src={preview.src}
                  alt={preview.alt}
                  decoding="async"
                  className="w-full h-auto rounded-2xl"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Project;