"use client";

import { motion, Variants } from "framer-motion";
import { Download, Cpu, Database, Zap, ArrowRight } from "lucide-react";
import { profile } from "@/data/site-data";

export function About() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }
    },
  };

  const cards = [
    {
      title: "AI Automation & Workflow Strategy",
      subtext: "Engineering sophisticated automated pipelines and integrating Large Language Models (LLMs) to eliminate manual bottlenecks and optimize high-velocity business processes with precision.",
      icon: Cpu,
      accent: "text-cyan-400",
    },
    {
      title: "Full-Stack Systems Architecture",
      subtext: "Designing mission-critical web applications with high-availability database architectures, ensuring seamless synchronization between intuitive frontends and powerful, secure backends.",
      icon: Database,
      accent: "text-emerald-400",
    },
    {
      title: "Intelligent Systems & API Fusion",
      subtext: "Orchestrating complex digital environments by connecting core web backends with advanced third-party APIs, smart automation layers, and specialized hardware-integration logic.",
      icon: Zap,
      accent: "text-blue-400",
    },
  ];

  return (
    <section id="about" className="section relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] -z-10" />

      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Professional Value Statement */}
          <motion.div 
            className="lg:col-span-5 space-y-8"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="space-y-4">
              <span className="eyebrow">
                About Me
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-white">
                I architect modern <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">web ecosystems</span> and deploy <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">AI-driven automation</span> to accelerate business growth.
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed max-w-xl">
                Combining a rigorous Computer Engineering foundation with expert full-stack development, I build scalable digital solutions and intelligent workflows. I specialize in bridging advanced AI capabilities with robust engineering to maximize operational efficiency and deliver high-impact technical results.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a 
                href={profile.resumeUrl}
                className="group relative inline-flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg transition-all duration-300 shadow-[0_0_20px_rgba(8,145,178,0.3)] hover:shadow-[0_0_25px_rgba(8,145,178,0.5)]"
              >
                <span>Download Technical CV</span>
                <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
              </a>
              <a 
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white font-bold rounded-lg transition-all duration-300"
              >
                <span>View My Work</span>
                <ArrowRight size={18} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Bento Metric Cards */}
          <motion.div 
            className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {cards.map((card, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className={`
                  relative p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800 backdrop-blur-sm
                  hover:border-cyan-500/50 transition-all duration-300 group
                  ${idx === 0 ? "md:col-span-2" : "md:col-span-1"}
                `}
              >
                <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity duration-500">
                   <card.icon size={48} className={card.accent} />
                </div>

                <div className="relative z-10 space-y-4">
                  <div className={`p-3 rounded-xl bg-zinc-800/50 inline-flex items-center justify-center ${card.accent}`}>
                    <card.icon size={24} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white font-mono tracking-tight">
                      {card.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      {card.subtext}
                    </p>
                  </div>
                </div>

                {/* Glassmorphic overlay effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
