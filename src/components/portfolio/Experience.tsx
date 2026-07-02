"use client";

import { motion } from "framer-motion";
import { experienceTimeline } from "@/data/site-data";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative w-full max-w-5xl mx-auto px-6 py-24 scroll-mt-28" style={{ zIndex: 2 }}>
      {/* Section Header */}
      <div className="mb-16 text-center md:text-left">
        <motion.h2
          className="text-3xl md:text-4xl font-bold tracking-tight text-white"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.45 }}
        >
          Experience & Journey
        </motion.h2>
        <motion.p
          className="mt-3 text-sm md:text-base text-slate-400 max-w-xl leading-relaxed"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          A timeline tracing full-stack development implementations, hardware-software logic, and high-level operational support.
        </motion.p>
      </div>

      {/* Timeline Wrapper Container */}
      <div className="relative border-l border-slate-800/80 ml-4 md:ml-6 space-y-12">
        {/* Glowing vertical rail accent */}
        <div 
          className="absolute left-[-1px] top-0 bottom-0 w-[2px]" 
          style={{
            background: "linear-gradient(180deg, var(--accent), rgba(250,204,21,0.05))"
          }}
        />

        {experienceTimeline.map((item, idx) => (
          <motion.div
            key={item.period}
            className="relative pl-8 group"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.45, delay: idx * 0.07 }}
          >
            {/* Custom Interactive Timeline Node Dot */}
            <div 
              className="absolute -left-[7px] top-2 w-3.5 h-3.5 rounded-full bg-slate-950 border-2 transition-transform duration-300 group-hover:scale-125"
              style={{ 
                borderColor: "var(--accent)",
                boxShadow: "0 0 10px rgba(250,204,21,0.4)"
              }}
            />

            {/* Clean Boxed Experience Card */}
            <div className="bg-slate-900/30 backdrop-blur-sm border border-slate-800/70 rounded-xl p-6 transition-all duration-300 hover:border-slate-700/60 hover:bg-slate-900/50">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <h3 className="text-lg font-bold text-slate-100 group-hover:text-[var(--accent)] transition-colors duration-200">
                  {item.title}
                </h3>
                <span 
                  className="inline-block px-3 py-1 text-xs font-mono rounded-full border border-slate-800 w-fit"
                  style={{ color: "var(--accent)", backgroundColor: "rgba(250,204,21,0.03)" }}
                >
                  {item.period}
                </span>
              </div>
              <p className="text-sm md:text-[0.95rem] leading-relaxed text-slate-400">
                {item.details}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}