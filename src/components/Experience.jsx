"use client";

import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  GraduationCap,
  CalendarDays,
  MapPin,
} from "lucide-react";

const experienceData = [
  {
    position: "Assistant Teacher",
    company: "Singhara Ramkanai High School",
    duration: "November 2023 - Present",
    location: "Bangladesh",
    description:
      "Working as an Assistant Teacher, helping students understand complex topics, developing effective communication skills, and maintaining a positive and collaborative learning environment.",
    icon: GraduationCap,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="relative overflow-hidden px-5 py-8">
      {/* Background Glow */}
      <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-emerald-500/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 left-0 h-72 w-72 rounded-full bg-cyan-500/5 blur-[120px]" />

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
            My Journey
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Work{" "}
            <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            My professional journey, responsibilities, and the skills I continue
            to develop through real-world experience.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative mx-auto max-w-3xl">
          {/* Timeline Line */}
          <div className="absolute bottom-10 left-6 top-10 w-px bg-linear-to-b from-emerald-400 via-cyan-400/50 to-transparent sm:left-8" />

          {experienceData.map((experience, index) => {
            const Icon = experience.icon;

            return (
              <motion.div
                key={experience.position}
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative flex gap-5 sm:gap-7"
              >
                {/* Timeline Icon */}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-[#0B0F19] text-emerald-400 shadow-lg shadow-emerald-500/10 sm:h-16 sm:w-16">
                  <Icon size={28} />
                </div>

                {/* Experience Card */}
                <motion.div
                  whileHover={{ y: -5 }}
                  className="flex-1 rounded-2xl border border-white/10 bg-[#111827]/80 p-5 shadow-lg shadow-black/10 transition-colors duration-300 hover:border-emerald-400/40 sm:p-7"
                >
                  {/* Duration */}
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/10 bg-emerald-400/5 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                    <CalendarDays size={14} />
                    {experience.duration}
                  </div>

                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {experience.position}
                  </h3>

                  <p className="mt-3 flex items-center gap-2 text-sm font-medium text-slate-300 sm:text-base">
                    <BriefcaseBusiness
                      size={17}
                      className="shrink-0 text-emerald-400"
                    />
                    {experience.company}
                  </p>

                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-400">
                    <MapPin size={15} className="shrink-0 text-emerald-400" />
                    {experience.location}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {experience.description}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
