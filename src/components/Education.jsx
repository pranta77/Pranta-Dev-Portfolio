
"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, CalendarDays } from "lucide-react";

const educationData = [
  {
    degree: "Diploma in Computer Science",
    institution: "Daffodil Institute of IT",
    subject: "Computer Science",
    duration: "2016 - 2020",
    description:
      "Completed a Diploma in Computer Science, gaining academic knowledge of computer fundamentals, programming, and software development.",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Marine Academy School and College",
    subject: "Business Studies",
    duration: "2016",
    description:
      "Completed my Secondary School Certificate with an academic foundation in business studies.",
  },
];

const Education = () => {
  return (
    <section id="education" className="relative overflow-hidden px-5 py-24">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-emerald-500/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-0 h-72 w-72 rounded-full bg-cyan-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
            Academic Background
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            My{" "}
            <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Education
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            My educational journey has helped me build a strong foundation
            in technology, problem-solving, and continuous learning.
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="relative mx-auto max-w-3xl">
          {/* Timeline Line */}
          <div className="absolute bottom-10 left-6 top-10 w-px bg-linear-to-b from-emerald-400 via-cyan-400/50 to-transparent sm:left-8" />

          <div className="space-y-8">
            {educationData.map((education, index) => (
              <motion.div
                key={education.degree}
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative flex gap-5 sm:gap-7"
              >
                {/* Timeline Icon */}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-[#0B0F19] text-emerald-400 shadow-lg shadow-emerald-500/10 sm:h-16 sm:w-16">
                  <GraduationCap size={28} />
                </div>

                {/* Education Card */}
                <motion.div
                  whileHover={{ y: -5 }}
                  className="flex-1 rounded-2xl border border-white/10 bg-[#111827]/80 p-5 shadow-lg shadow-black/10 transition-colors duration-300 hover:border-emerald-400/40 sm:p-7"
                >
                  {/* Duration */}
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/10 bg-emerald-400/5 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                    <CalendarDays size={14} />
                    {education.duration}
                  </div>

                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {education.degree}
                  </h3>

                  <p className="mt-2 font-medium text-slate-300">
                    {education.institution}
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-400">
                    <BookOpen size={16} className="text-emerald-400" />
                    {education.subject}
                  </div>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {education.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
