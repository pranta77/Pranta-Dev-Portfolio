
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks
        .map((link) => document.querySelector(link.href))
        .filter(Boolean);

      let currentSection = "home";

      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-[#0B0F19]/95 py-0 shadow-lg shadow-black/10 backdrop-blur-xl"
          : "border-transparent bg-[#0B0F19]/80 py-1 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        {/* Logo */}
        
<Link
  href="#home"
  onClick={closeMenu}
  className="group flex items-center gap-2.5"
>
  {/* Logo Icon */}
  <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-emerald-400/30 bg-linear-to-br from-emerald-400/20 to-cyan-400/10 shadow-lg shadow-emerald-500/10 transition-all duration-300 group-hover:rotate-6 group-hover:border-emerald-400/60 group-hover:shadow-emerald-400/20">
    <span className="bg-linear-to-br from-emerald-300 via-emerald-400 to-cyan-400 bg-clip-text text-xl font-black text-transparent">
      P
    </span>
    <span className="absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
  </span>

  {/* Brand Name */}
  <span className="flex flex-col leading-none">
    <span className="text-xl font-extrabold tracking-tight text-white transition-colors group-hover:text-emerald-300 sm:text-2xl">
      PRANTA<span className="text-emerald-400">.</span>
    </span>
    <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.28em] text-slate-400">
      Web Developer
    </span>
  </span>
</Link>


        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);

            return (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`relative py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? "text-emerald-400"
                      : "text-slate-300 hover:text-emerald-400"
                  }`}
                >
                  {link.name}

                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-linear-to-r from-emerald-400 to-cyan-400"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Contact Button */}
        <Link
          href="#contact"
          className="hidden items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/5 px-5 py-2.5 text-sm font-semibold text-emerald-400 transition-all hover:border-emerald-400/60 hover:bg-emerald-400/10 md:inline-flex"
        >
          Let&apos;s Talk
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-lg border border-white/10 bg-white/5 p-2 text-white transition hover:border-emerald-400/40 hover:text-emerald-400 lg:hidden"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-white/10 bg-[#0B0F19]/98 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);

                return (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-emerald-400/10 text-emerald-400"
                          : "text-slate-300 hover:bg-white/5 hover:text-emerald-400"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="px-5 pb-5">
              <Link
                href="#contact"
                onClick={closeMenu}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-emerald-400 to-cyan-400 px-5 py-3 font-semibold text-slate-950"
              >
                Let&apos;s Talk
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
