
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Download,
  ArrowUpRight,
  Code2,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0B0F19] px-5 pb-16 pt-28 sm:px-8"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-2">

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Small Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-400">
            <Sparkles size={16} />
            Welcome to my portfolio
          </div>

          <p className="mb-3 text-lg font-medium text-slate-400">
            Hello, I&apos;m
          </p>

          {/* Name */}
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            Pranta Nath
            <span className="text-emerald-400">.</span>
          </h1>

          {/* Designation */}
          <h2 className="mt-5 text-2xl font-semibold leading-snug text-slate-300 sm:text-3xl">
            Full-Stack Web Developer
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            I build modern, responsive, and user-friendly web applications
            with a focus on clean code and meaningful user experiences.
            I enjoy transforming creative ideas into practical digital
            solutions while continuously learning and improving my skills.
          </p>

          {/* Technology Highlight */}
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <Code2 size={17} className="text-emerald-400" />
            <span>React.js</span>
            <span className="text-slate-600">/</span>
            <span>Next.js</span>
            <span className="text-slate-600">/</span>
            <span>Node.js</span>
            <span className="text-slate-600">/</span>
            <span>MongoDB</span>
          </div>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <motion.a
              href="/Pranta-Resume.pdf"
              download
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="group flex items-center gap-2 rounded-xl bg-linear-to-r from-emerald-500 to-cyan-500 px-6 py-3.5 font-semibold text-[#0B0F19] shadow-lg shadow-emerald-500/20 transition-shadow hover:shadow-emerald-500/40"
            >
              <Download size={19} />
              Download Resume
            </motion.a>

            <motion.div
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              <Link
                href="#projects"
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white backdrop-blur-md transition hover:border-emerald-400/50 hover:bg-emerald-400/10"
              >
                View Projects
                <ArrowUpRight size={19} />
              </Link>
            </motion.div>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center gap-4">
            <span className="text-sm text-slate-500">Find me on</span>

            <a
              href="https://github.com/pranta77"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:text-emerald-400"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/pranta-dev/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:text-emerald-400"
            >
              <FaLinkedin size={21} />
            </a>
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative flex justify-center md:justify-end"
        >
          {/* Outer Glow */}
          <div className="absolute inset-0 m-auto h-72 w-72 rounded-full bg-emerald-400/20 blur-[80px] sm:h-96 sm:w-96" />

          {/* Decorative Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-80 w-80 rounded-full border border-dashed border-emerald-400/30 sm:h-107.5 sm:w-107.5"
          />

          {/* Image Frame */}
          <div className="relative h-72 w-72 rounded-4xl border border-emerald-400/30 bg-linear-to-br from-emerald-400/20 to-cyan-400/10 p-2 shadow-2xl shadow-emerald-500/10 sm:h-96 sm:w-96">
            <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] bg-slate-800">
              <Image
                src="/images/Half.jpg"
                alt="Pranta Dev - Full Stack Web Developer"
                fill
                priority
                className="object-cover transition duration-700 hover:scale-105"
                sizes="(max-width: 640px) 288px, 384px"
              />

              <div className="absolute inset-0 bg-linear-to-t from-[#0B0F19]/40 via-transparent to-transparent" />
            </div>
          </div>

          {/* Floating Tech Card */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-10 top-12 hidden items-center gap-3 rounded-xl border border-white/10 bg-[#151D2D]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:flex"
          >
            <div className="rounded-lg bg-emerald-400/10 p-2 text-emerald-400">
              <Code2 size={22} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                Clean Code
              </p>
              <p className="text-xs text-slate-400">
                Modern Development
              </p>
            </div>
          </motion.div>

          {/* Floating Developer Card */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-5 -right-1 rounded-xl border border-white/10 bg-[#151D2D]/90 px-5 py-4 shadow-xl backdrop-blur-xl sm:-right-8"
          >
            <p className="text-xs text-slate-400">Focused on</p>
            <p className="mt-1 font-semibold text-emerald-400">
              Web Development
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
