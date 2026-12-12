
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart,
  ArrowUp,
  ArrowUpRight,
} from "lucide-react";
import { FaGithub, FaLinkedin ,FaFacebook } from "react-icons/fa";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/pranta77",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/pranta-dev/",
    icon: FaLinkedin,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/prantadev.777",
    icon: FaFacebook,
  },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0B0F19] px-5 pt-16 pb-8">
      {/* Background Glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-emerald-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Footer Main Content */}
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            
<Link
  href="/"
  className="group inline-flex items-center gap-2.5"
>
  {/* Logo Icon */}
  <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-emerald-400/30 bg-linear-to-br from-emerald-400/20 to-cyan-400/10 shadow-lg shadow-emerald-500/10 transition-all duration-300 group-hover:rotate-6 group-hover:border-emerald-400/60 group-hover:shadow-emerald-400/20">
    <span className="bg-linear-to-br from-emerald-300 via-emerald-400 to-cyan-400 bg-clip-text text-2xl font-black text-transparent">
      P
    </span>

    <span className="absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
  </span>

  {/* Brand Name */}
  <span className="flex flex-col leading-none">
    <span className="text-2xl font-extrabold tracking-tight text-white transition-colors group-hover:text-emerald-300">
      PRANTA<span className="text-emerald-400">.</span>
    </span>

    <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.28em] text-slate-400">
      Web Developer
    </span>
  </span>
</Link>


            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
              Full-Stack Web Developer passionate about building modern,
              responsive, and user-friendly web applications.
            </p>

            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-400"
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="mb-5 text-lg font-bold text-white">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="w-fit text-sm text-slate-400 transition-colors hover:text-emerald-400"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Let's Connect */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="mb-5 text-lg font-bold text-white">
              Let&apos;s Connect
            </h3>

            <p className="text-sm leading-7 text-slate-400">
              Have an exciting project or opportunity? Let&apos;s connect
              and create something meaningful together.
            </p>

            <a
              href="mailto:devpranta0@gmail.com"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-emerald-400 transition-colors hover:text-cyan-400"
            >
              Get In Touch
              <ArrowUpRight size={17} />
            </a>
          </motion.div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 sm:flex-row">
          <p className="text-center text-xs text-slate-500 sm:text-left">
            © {new Date().getFullYear()} Pranta Dev. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            Crafted with
            <Heart size={13} className="fill-red-400 text-red-400" />
            by <span className="font-semibold text-slate-300">Pranta</span>
          </p>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition-all hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-400"
          >
            Back to Top
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
