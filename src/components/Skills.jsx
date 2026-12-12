"use client";

import { Code2, Server, Wrench, Sparkles, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend Development",
    subtitle: "Building modern user interfaces",
    icon: Code2,
    number: "01",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "DaisyUI",
      "shadcn/ui",
    ],
  },
  {
    title: "Backend Development",
    subtitle: "Building server-side applications",
    icon: Server,
    number: "02",
    skills: ["Node.js", "Express.js", "MongoDB", "REST API", "Better Auth"],
  },
  {
    title: "Tools & Technologies",
    subtitle: "Tools for efficient development",
    icon: Wrench,
    number: "03",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "npm"],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#0B0F19] px-5 py-24 sm:px-8"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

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
            My Expertise
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Technical{" "}
            <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Technologies and tools I use to build modern, responsive, and
            functional web applications.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{ y: -7 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-7 transition-colors duration-300 hover:border-emerald-400/40 hover:bg-white/6"
              >
                {/* Card Glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-emerald-400/0 blur-3xl transition-all duration-500 group-hover:bg-emerald-400/10" />

                {/* Card Header */}
                <div className="relative mb-8 flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-emerald-400 transition duration-300 group-hover:bg-emerald-400 group-hover:text-[#0B0F19]">
                      <Icon size={26} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {category.title}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="text-sm font-semibold text-slate-600">
                    {category.number}
                  </span>
                </div>

                {/* Skills */}
                <div className="relative flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.1 + skillIndex * 0.04,
                      }}
                      whileHover={{ scale: 1.06, y: -2 }}
                      className="cursor-default rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors duration-300 hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-400"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                {/* Bottom Decoration */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-emerald-400 to-cyan-400 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-3 text-center text-sm text-slate-500"
        >
          Always exploring new technologies
          <ArrowUpRight size={16} className="text-emerald-400" />
          <span className="font-medium text-emerald-400">
            Growing Every Day
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
