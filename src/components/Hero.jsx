
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Download,
  ArrowUpRight,
  Code2,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Hero = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      // Main entrance animation
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".hero-badge", {
        y: 25,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          ".hero-greeting",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.3"
        )
        .from(
          ".hero-letter",
          {
            y: 70,
            opacity: 0,
            rotateX: -80,
            stagger: 0.045,
            duration: 0.8,
          },
          "-=0.2"
        )
        .from(
          ".hero-designation",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.4"
        )
        .from(
          ".hero-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.35"
        )
        .from(
          ".hero-tech",
          {
            y: 15,
            opacity: 0,
            stagger: 0.1,
            duration: 0.5,
          },
          "-=0.3"
        )
        .from(
          ".hero-actions",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.2"
        )
        .from(
          ".hero-social",
          {
            y: 20,
            opacity: 0,
            stagger: 0.12,
            duration: 0.5,
          },
          "-=0.3"
        );

      // Profile image entrance
      gsap.from(".hero-profile", {
        scale: 0.8,
        opacity: 0,
        x: 50,
        rotate: 5,
        duration: 1.2,
        delay: 0.3,
        ease: "power3.out",
      });

      // Decorative ring rotation
      gsap.to(".hero-ring", {
        rotate: 360,
        duration: 35,
        repeat: -1,
        ease: "none",
      });

      // Floating technology cards
      gsap.to(".hero-float-top", {
        y: -12,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-float-bottom", {
        y: 12,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: container }
  );

  const name = "Pranta Nath";

  return (
    <section
      ref={container}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0B0F19] px-5 pb-16 pt-28 sm:px-8"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/3 blur-[100px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-2">

        {/* Introduction */}
        <div>
          {/* Small Badge */}
          <div className="hero-badge mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-400">
            <Sparkles size={16} />
            Welcome to my portfolio
          </div>

          <p className="hero-greeting mb-3 text-lg font-medium text-slate-400">
            Hello, I&apos;m
          </p>

          {/* Animated Name */}
          <h1
            aria-label={name}
            className="overflow-hidden text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            <span aria-hidden="true">
              {Array.from(name).map((letter, index) => (
                <span
                  key={index}
                  className={`hero-letter inline-block ${
                    letter === " " ? "w-3 sm:w-4" : ""
                  }`}
                >
                  {letter === " " ? "\u00A0" : letter}
                </span>
              ))}
            </span>
            <span className="text-emerald-400">.</span>
          </h1>

          {/* Designation */}
          <h2 className="hero-designation mt-5 text-2xl font-semibold leading-snug text-slate-300 sm:text-3xl">
            Full-Stack Web Developer
          </h2>

          {/* Description */}
          <p className="hero-description mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            I build modern, responsive, and user-friendly web applications
            with a focus on clean code and meaningful user experiences.
            I enjoy transforming creative ideas into practical digital
            solutions while continuously learning and improving my skills.
          </p>

          {/* Technology Highlight */}
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <Code2 size={17} className="text-emerald-400" />

            {["React.js", "Next.js", "Node.js", "MongoDB"].map(
              (tech, index) => (
                <span key={tech} className="flex items-center gap-2">
                  <span className="hero-tech">{tech}</span>

                  {index !== 3 && (
                    <span className="text-slate-600">/</span>
                  )}
                </span>
              )
            )}
          </div>

          {/* CTA Buttons */}
          <div className="hero-actions mt-9 flex flex-wrap gap-4">
            <a
              href="/Pranta-Resume.pdf"
              download
              className="group flex items-center gap-2 rounded-xl bg-linear-to-r from-emerald-500 to-cyan-500 px-6 py-3.5 font-semibold text-[#0B0F19] shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-emerald-500/40"
            >
              <Download size={19} className="transition-transform duration-300 group-hover:translate-y-0.5" />
              Download Resume
            </a>

            <Link
              href="#projects"
              className="group flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:bg-emerald-400/10"
            >
              View Projects
              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center gap-4">
            <span className="hero-social text-sm text-slate-500">
              Find me on
            </span>

            <a
              href="https://github.com/pranta77"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hero-social rounded-full border border-white/10 bg-white/5 p-3 text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:text-emerald-400"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/pranta-dev/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hero-social rounded-full border border-white/10 bg-white/5 p-3 text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:text-emerald-400"
            >
              <FaLinkedin size={21} />
            </a>
          </div>
        </div>

        {/* Profile Image */}
        <div className="hero-profile relative flex justify-center md:justify-end">

          {/* Outer Glow */}
          <div className="absolute inset-0 m-auto h-72 w-72 rounded-full bg-emerald-400/20 blur-[80px] sm:h-96 sm:w-96" />

          {/* Decorative Ring */}
          <div className="hero-ring absolute h-80 w-80 rounded-full border border-dashed border-emerald-400/30 sm:h-107.5 sm:w-107.5" />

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
          <div className="hero-float-top absolute -left-10 top-12 hidden items-center gap-3 rounded-xl border border-white/10 bg-[#151D2D]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:flex">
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
          </div>

          {/* Floating Developer Card */}
          <div className="hero-float-bottom absolute -bottom-5 -right-1 rounded-xl border border-white/10 bg-[#151D2D]/90 px-5 py-4 shadow-xl backdrop-blur-xl sm:-right-8">
            <p className="text-xs text-slate-400">
              Focused on
            </p>

            <p className="mt-1 font-semibold text-emerald-400">
              Web Development
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
