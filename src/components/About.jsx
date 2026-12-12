
"use client";

import {
  Code2,
  Lightbulb,
  Rocket,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "I enjoy writing clean, organized, and maintainable code while following good development practices.",
    number: "01",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "I love exploring challenges and finding practical solutions through logical thinking.",
    number: "02",
  },
  {
    icon: Rocket,
    title: "Continuous Learning",
    description:
      "I believe in continuous improvement and always enjoy learning new tools and technologies.",
    number: "03",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0B0F19] px-5 py-8 sm:px-8"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-400">
            <Sparkles size={16} />
            Get To Know Me
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            About <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Me</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            A little introduction about my journey, passion, and what motivates
            me as a developer.
          </p>
        </motion.div>

        {/* About Content */}
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-400">
              My Journey
            </p>

            <h3 className="mb-7 text-3xl font-bold leading-snug text-white sm:text-4xl">
              Building Digital Experiences with{" "}
              <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Passion & Purpose.
              </span>
            </h3>

            <div className="space-y-5 text-base leading-8 text-slate-400">
              <p>
                My programming journey started with curiosity about how
                websites work and how digital experiences are created. That
                curiosity gradually turned into a passion for web development.
              </p>

              <p>
                I enjoy building responsive and user-friendly applications
                using modern technologies like React, Next.js, JavaScript,
                Node.js, Express.js, and MongoDB. I love solving problems,
                exploring new technologies, and writing clean, maintainable
                code.
              </p>

              <p>
                Outside programming, I enjoy exploring technology, learning
                new things, and spending time on activities that keep me
                creative and motivated. My goal is to become a skilled
                developer and contribute to meaningful real-world projects.
              </p>
            </div>

            {/* Bottom Highlight */}
            <div className="mt-9 flex items-center gap-3 border-t border-white/10 pt-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                <Sparkles size={22} />
              </div>

              <div>
                <p className="font-semibold text-white">
                  Always Learning, Always Building
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Focused on growth and meaningful solutions.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Highlight Cards */}
          <div className="space-y-5">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 35 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  whileHover={{ y: -5 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-6 transition-colors duration-300 hover:border-emerald-400/40 hover:bg-white/6 sm:p-7"
                >
                  {/* Hover Background */}
                  <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-emerald-400/0 blur-3xl transition-all duration-500 group-hover:bg-emerald-400/10" />

                  <div className="relative flex gap-5">
                    {/* Icon */}
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-emerald-400/10 bg-emerald-400/10 text-emerald-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-400 group-hover:text-[#0B0F19]">
                      <Icon size={27} />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <h4 className="text-lg font-semibold text-white sm:text-xl">
                          {item.title}
                        </h4>

                        <span className="text-sm font-medium text-slate-600">
                          {item.number}
                        </span>
                      </div>

                      <p className="text-sm leading-7 text-slate-400 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Accent */}
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-emerald-400 to-cyan-400 transition-all duration-500 group-hover:w-full" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Decorative Text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 flex items-center justify-center gap-3 text-sm font-medium text-slate-500"
        >
          <span className="h-px w-10 bg-slate-700" />
          Passion for Development
          <ArrowUpRight size={15} className="text-emerald-400" />
          <span className="h-px w-10 bg-slate-700" />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
