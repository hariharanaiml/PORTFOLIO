"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUp,
  CheckCircle2,
  Code2,
  Download,
  ExternalLink,
  Mail,
  Menu,
  Moon,
  Send,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import {
  achievements,
  certifications,
  contactCards,
  education,
  experience,
  mlShowcase,
  profile,
  projects,
  skillGroups,
  socials,
} from "@/data/portfolio";

const sections = [
  "home",
  "about",
  "education",
  "skills",
  "projects",
  "experience",
  "ml",
  "certifications",
  "achievements",
  "contact",
];

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "ml", label: "AI/ML" },
  { id: "contact", label: "Contact" },
];

const socialIcons = {
  GitHub: Code2,
  LinkedIn: ExternalLink,
  Email: Mail,
  LeetCode: Sparkles,
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <motion.div
      className="mx-auto mb-12 max-w-3xl text-center"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      variants={fadeUp}
      transition={{ duration: 0.55 }}
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-500 dark:text-cyan-300">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {copy ? (
        <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
          {copy}
        </p>
      ) : null}
    </motion.div>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const stored = localStorage.getItem("theme") as "dark" | "light" | null;
    const initial = stored ?? "dark";
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex size-10 items-center justify-center rounded-full border border-slate-300/70 bg-white/75 text-slate-800 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-cyan-400 dark:border-white/10 dark:bg-white/10 dark:text-white"
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 },
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div
        className="fixed left-0 top-0 z-50 h-1 origin-left bg-cyan-400"
        style={{ scaleX }}
      />
      <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/75">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-3 text-left"
            aria-label="Go to home"
          >
            <span className="grid size-10 place-items-center rounded-full bg-slate-950 text-sm font-black text-white dark:bg-white dark:text-slate-950">
              HR
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-bold text-slate-950 dark:text-white">
                Hariharan R
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400">
                AI/ML Portfolio
              </span>
            </span>
          </button>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active === item.id
                    ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-slate-300/70 bg-white/75 text-slate-800 backdrop-blur lg:hidden dark:border-white/10 dark:bg-white/10 dark:text-white"
              aria-label="Toggle navigation"
              title="Toggle navigation"
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>

        {open ? (
          <div className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden dark:border-white/10 dark:bg-slate-950">
            <div className="grid gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    scrollToSection(item.id);
                    setOpen(false);
                  }}
                  className="rounded-lg px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}

function Hero() {
  const titles = useMemo(
    () => ["AI/ML Student", "Full-Stack Developer", "Python Developer"],
    [],
  );
  const [text, setText] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = titles[titleIndex];
    const delay = deleting ? 42 : 82;
    const timeout = window.setTimeout(() => {
      if (!deleting && charIndex < current.length) {
        setText(current.slice(0, charIndex + 1));
        setCharIndex((value) => value + 1);
      } else if (!deleting) {
        setDeleting(true);
      } else if (charIndex > 0) {
        setText(current.slice(0, charIndex - 1));
        setCharIndex((value) => value - 1);
      } else {
        setDeleting(false);
        setTitleIndex((value) => (value + 1) % titles.length);
      }
    }, !deleting && charIndex === current.length ? 1300 : delay);

    return () => window.clearTimeout(timeout);
  }, [charIndex, deleting, titleIndex, titles]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-24 sm:px-8"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(20,184,166,0.24),transparent_34%),radial-gradient(circle_at_82%_28%,rgba(99,102,241,0.2),transparent_32%),linear-gradient(135deg,#f8fafc,#e2e8f0)] dark:bg-[radial-gradient(circle_at_18%_20%,rgba(20,184,166,0.26),transparent_34%),radial-gradient(circle_at_82%_28%,rgba(99,102,241,0.2),transparent_32%),linear-gradient(135deg,#020617,#111827_54%,#020617)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-white to-transparent dark:from-slate-950" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 pb-16 pt-8 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-white/70 px-4 py-2 text-sm font-semibold text-cyan-700 shadow-sm backdrop-blur dark:bg-white/10 dark:text-cyan-200">
            <Sparkles size={16} />
            Building intelligent web experiences
          </div>
          <h1 className="max-w-4xl text-5xl font-black leading-[0.98] text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 min-h-10 text-2xl font-semibold text-cyan-700 dark:text-cyan-300 sm:text-3xl">
            {text}
            <span className="ml-1 animate-pulse">|</span>
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300">
            {profile.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.resumePath}
              download
              className="inline-flex h-12 items-center gap-2 rounded-full bg-slate-950 px-6 text-sm font-bold text-white shadow-lg shadow-cyan-500/10 transition hover:-translate-y-0.5 hover:bg-cyan-600 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-200"
            >
              <Download size={18} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 text-sm font-bold text-slate-900 backdrop-blur transition hover:-translate-y-0.5 hover:border-cyan-400 dark:border-white/15 dark:bg-white/10 dark:text-white"
            >
              <Mail size={18} />
              Contact Me
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {socials.map((social) => {
              const Icon =
                socialIcons[social.label as keyof typeof socialIcons] ??
                ExternalLink;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex size-11 items-center justify-center rounded-full border border-slate-300 bg-white/70 text-slate-800 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-600 dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
                  aria-label={social.label}
                  title={social.label}
                >
                  <Icon size={19} />
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto aspect-square w-full max-w-[430px]"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-400 via-blue-500 to-emerald-400 p-[1px] shadow-2xl shadow-cyan-500/20">
            <div className="grid h-full place-items-center rounded-[2rem] bg-white/80 p-8 backdrop-blur-xl dark:bg-slate-950/80">
              <div className="relative grid aspect-square w-full place-items-center rounded-full border border-slate-200 bg-gradient-to-br from-slate-950 to-slate-800 text-white shadow-inner dark:border-white/10">
                <div className="absolute inset-8 rounded-full border border-cyan-300/30" />
                <div className="text-center">
                  <p className="text-7xl font-black tracking-normal sm:text-8xl">
                    HR
                  </p>
                  <p className="mt-3 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">
                    AI & ML
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Me"
          title="A student developer connecting data, models, and products."
          copy={profile.objective}
        />
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-white/[0.04]"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h3 className="text-2xl font-bold text-slate-950 dark:text-white">
              Professional Summary
            </h3>
            <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
              {profile.intro}
            </p>
            <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
              My academic path is centered on AI and ML, while my projects show
              a practical blend of predictive modeling, REST API design,
              authentication, database modeling, and responsive web interfaces.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-4"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
          >
            {[
              ["Current Degree", "B.E CSE (AI & ML), 2024 - 2028"],
              ["Core Focus", "Machine Learning, Data Science, MERN Stack"],
              ["Coding Practice", "425+ combined problems across platforms"],
              ["Portfolio Theme", "Fast, accessible, ATS-friendly profile"],
            ].map(([label, value]) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">
                  {label}
                </p>
                <p className="mt-2 text-lg font-bold text-slate-950 dark:text-white">
                  {value}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="bg-slate-50 px-5 py-24 dark:bg-white/[0.03] sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Education"
          title="Academic timeline"
          copy="A focused progression from school foundations into computer science, artificial intelligence, and machine learning."
        />
        <div className="relative space-y-6 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-cyan-300 dark:before:bg-cyan-400/40">
          {education.map((item, index) => (
            <motion.article
              key={item.degree}
              className="relative ml-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-950/60"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeUp}
              transition={{ delay: index * 0.05 }}
            >
              <span className="absolute -left-[2.45rem] top-7 size-4 rounded-full border-4 border-white bg-cyan-500 dark:border-slate-950" />
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    {item.institution}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-bold text-cyan-700 dark:text-cyan-300">
                    {item.period}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {item.score}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-200"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="Technical toolkit"
          copy="Grouped skills from the resume, presented with practical confidence indicators for a student portfolio."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.article
                key={group.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.04]"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                variants={fadeUp}
                transition={{ delay: index * 0.04 }}
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-200">
                    <Icon size={21} />
                  </span>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                    {group.title}
                  </h3>
                </div>
                <div className="space-y-5">
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          {skill.name}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-white/10">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-slate-50 px-5 py-24 dark:bg-white/[0.03] sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Projects"
          title="Applied machine learning and full-stack builds"
          copy="Resume projects expanded into recruiter-friendly case cards with technology, features, and implementation challenges."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className="group flex min-h-[520px] flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-2 hover:border-cyan-300 hover:shadow-2xl dark:border-white/10 dark:bg-slate-950/60"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ delay: index * 0.06 }}
            >
              <div className="mb-5 h-32 rounded-xl bg-[linear-gradient(135deg,rgba(6,182,212,0.18),rgba(16,185,129,0.16)),radial-gradient(circle_at_75%_25%,rgba(99,102,241,0.26),transparent_34%)] p-5">
                <div className="flex h-full items-end justify-between">
                  <BrainBadge />
                  {project.year ? (
                    <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-slate-800 backdrop-blur dark:bg-slate-950/70 dark:text-white">
                      {project.year}
                    </span>
                  ) : null}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                {project.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <ul className="mt-5 space-y-2">
                {project.features.slice(0, 3).map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-2 text-sm leading-6 text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 shrink-0 text-cyan-500" size={16} />
                    {feature}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-6 text-slate-500 dark:text-slate-400">
                <span className="font-bold text-slate-700 dark:text-slate-200">
                  Challenge:
                </span>{" "}
                {project.challenges}
              </p>
              <div className="mt-auto flex gap-3 pt-6">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-slate-800 transition hover:border-cyan-400 hover:text-cyan-600 dark:border-white/15 dark:text-white"
                  >
                    <Code2 size={16} />
                    GitHub
                  </a>
                ) : null}
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-4 py-2 text-sm font-bold text-white"
                  >
                    <ExternalLink size={16} />
                    Live
                  </a>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrainBadge() {
  return (
    <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-slate-950 text-cyan-200 shadow-lg dark:bg-white dark:text-slate-950">
      <Sparkles size={25} />
    </span>
  );
}

function ExperienceAndMl() {
  return (
    <>
      <section id="experience" className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Experience"
            title="Internship and training"
            copy="Hands-on MERN stack training with backend development, deployment, debugging, and version control exposure."
          />
          {experience.map((item) => (
            <motion.article
              key={item.organization}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-white/[0.04]"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="flex flex-wrap justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-950 dark:text-white">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    {item.organization}
                  </p>
                </div>
                <span className="h-fit rounded-full bg-cyan-50 px-4 py-2 text-sm font-bold text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-200">
                  {item.period}
                </span>
              </div>
              <ul className="mt-6 grid gap-3">
                {item.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex gap-3 leading-7 text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-1 shrink-0 text-cyan-500" size={18} />
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="ml" className="bg-slate-950 px-5 py-24 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Machine Learning"
            title="AI/ML showcase"
            copy="Models, datasets, technologies, and research interests reflected by the resume projects."
          />
          <div className="grid gap-6 lg:grid-cols-4">
            {[
              ["Models", mlShowcase.models],
              ["Datasets", mlShowcase.datasets],
              ["Technologies", mlShowcase.technologies],
              ["Research Interests", mlShowcase.interests],
            ].map(([title, items]) => (
              <motion.div
                key={title as string}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                variants={fadeUp}
              >
                <h3 className="mb-4 text-lg font-bold">{title as string}</h3>
                <div className="flex flex-wrap gap-2">
                  {(items as string[]).map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-cyan-300/10 px-3 py-1 text-sm font-semibold text-cyan-100"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function CertificationsAndAchievements() {
  return (
    <section id="certifications" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications and achievements"
          copy="A compact view of resume-listed accomplishments, competitive participation, and coding profile progress."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="mb-5 text-xl font-bold text-slate-950 dark:text-white">
              Certifications
            </h3>
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="rounded-xl bg-slate-50 p-5 dark:bg-white/[0.05]"
              >
                <p className="font-bold text-slate-950 dark:text-white">
                  {cert.title}
                </p>
                <p className="mt-1 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                  {cert.provider}
                </p>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>

          <div id="achievements" className="grid gap-4">
            {achievements.map((achievement) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.04]"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={fadeUp}
                >
                  <div className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-200">
                      <Icon size={21} />
                    </span>
                    <div>
                      <h3 className="font-bold text-slate-950 dark:text-white">
                        {achievement.title}
                      </h3>
                      <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const message = String(form.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="bg-slate-50 px-5 py-24 dark:bg-white/[0.03] sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let us build something useful"
          copy="Reach out for internships, collaborations, AI/ML project work, or full-stack development opportunities."
        />
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="grid gap-4">
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <a
                  key={card.label}
                  href={card.href}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-cyan-300 dark:border-white/10 dark:bg-slate-950/60"
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-200">
                    <Icon size={21} />
                  </span>
                  <span>
                    <span className="block text-sm text-slate-500 dark:text-slate-400">
                      {card.label}
                    </span>
                    <span className="block font-bold text-slate-950 dark:text-white">
                      {card.value}
                    </span>
                  </span>
                </a>
              );
            })}
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-950/60 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                Name
                <input
                  name="name"
                  required
                  className="h-12 rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-950 outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-white/[0.05] dark:text-white"
                  placeholder="Your name"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                Email
                <input
                  name="email"
                  type="email"
                  required
                  className="h-12 rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-950 outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-white/[0.05] dark:text-white"
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              Message
              <textarea
                name="message"
                required
                rows={6}
                className="resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition focus:border-cyan-400 dark:border-white/10 dark:bg-white/[0.05] dark:text-white"
                placeholder="Tell me about the opportunity or project..."
              />
            </label>
            <button
              type="submit"
              className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-cyan-500 px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-cyan-600"
            >
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return visible ? (
    <button
      type="button"
      onClick={() => scrollToSection("home")}
      className="fixed bottom-6 right-5 z-40 grid size-12 place-items-center rounded-full bg-slate-950 text-white shadow-xl transition hover:-translate-y-1 dark:bg-white dark:text-slate-950"
      aria-label="Back to top"
      title="Back to top"
    >
      <ArrowUp size={20} />
    </button>
  ) : null;
}

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950 selection:bg-cyan-300 selection:text-slate-950 dark:bg-slate-950 dark:text-white">
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <ExperienceAndMl />
      <CertificationsAndAchievements />
      <Contact />
      <BackToTop />
      <footer className="border-t border-slate-200 px-5 py-8 text-center text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
        Built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.
      </footer>
    </main>
  );
}
