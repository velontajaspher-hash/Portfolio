"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink, Github, Database, Cpu, Target, AlertCircle, X, Terminal, Network } from "lucide-react";
import { Project } from "@/data/site-data";
import { CyberRobot, CyberBackground } from "./CyberEnvironment";

export function ProjectDetail({ project }: { project: Project }) {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <motion.main 
      layoutId={project.id}
      className="relative min-h-screen text-slate-100 py-20 px-4 md:px-8 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <CyberBackground />
      <CyberRobot />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Navigation & Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12"
        >
          <Link 
            href="/#projects" 
            className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-all group px-4 py-2 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-cyan-500/50"
          >
            <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
            Back to Portfolio
          </Link>
          
          <div className="flex flex-wrap gap-4">
            {project.demoUrl && project.demoUrl !== "#" && (
              <a 
                href={project.demoUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-cyan-600 text-slate-950 font-bold rounded-xl hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-900/20 border border-cyan-400/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.5)]"
              >
                Live Demo <ExternalLink size={18} />
              </a>
            )}
            {project.repourl && project.repourl !== "#" && (
              <a 
                href={project.repourl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-900 text-slate-100 font-bold rounded-xl hover:bg-zinc-800 transition-all border border-zinc-700 hover:border-magenta-500/50 hover:shadow-[0_0_15px_rgba(217,70,239,0.3)]"
              >
                GitHub <Github size={18} />
              </a>
            )}
          </div>
        </motion.div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest border border-cyan-500/20 mb-4 inline-block">
              {project.category}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-cyan-400">
              {project.title}
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed mb-8">
              {project.summary}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span 
                  key={tech} 
                  className="px-3 py-1 bg-zinc-900 border border-zinc-800 text-cyan-100/80 text-xs font-mono rounded-lg shadow-sm border-l-2 border-l-cyan-500/50"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {project.images && project.images.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="relative aspect-video rounded-2xl overflow-hidden border border-cyan-800/30 shadow-2xl group cursor-zoom-in hover:scale-[1.02] transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
              onClick={() => setActiveImage(project.images![0])}
            >
              <Image 
                src={project.images[0]} 
                alt={project.title} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
              <div className="absolute top-4 right-4 bg-zinc-950/80 p-2 rounded-lg border border-zinc-800 opacity-0 group-hover:opacity-100 transition-opacity">
                <Terminal size={16} className="text-cyan-400" />
              </div>
            </motion.div>
          )}
        </div>

        {/* Case Study Deep Dive */}
        {project.caseStudy && (
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20"
          >
            {/* Problem Statement */}
            <div className="p-8 rounded-2xl bg-zinc-900/60 border border-cyan-800/40 backdrop-blur-sm relative overflow-hidden group hover:border-cyan-500/60 transition-colors">
              <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500/20" />
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center mb-6 border border-rose-500/20 group-hover:shadow-[0_0_10px_rgba(244,63,94,0.3)] transition-all">
                <AlertCircle size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-100 uppercase tracking-tight">System Bottleneck</h3>
              <p className="text-slate-400 leading-relaxed italic">
                &quot;{project.caseStudy.problemStatement}&quot;
              </p>
            </div>

            {/* Architecture */}
            <div className="p-8 rounded-2xl bg-zinc-900/60 border border-magenta-800/30 backdrop-blur-sm relative overflow-hidden group hover:border-magenta-500/50 transition-colors">
              <div className="absolute top-0 left-0 w-1 h-full bg-magenta-500/20" />
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-6 border border-cyan-500/20 group-hover:shadow-[0_0_10px_rgba(34,211,238,0.3)] transition-all">
                <Cpu size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-100 uppercase tracking-tight">Technical Solution</h3>
              <p className="text-slate-400 leading-relaxed">
                {project.caseStudy.architecture}
              </p>
            </div>

            {/* System Architecture Blueprint / Logic */}
            <div className="md:col-span-2 p-8 rounded-2xl bg-zinc-900/70 border border-zinc-800/80 backdrop-blur-sm overflow-hidden group hover:border-cyan-500/40 transition-colors">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                
                {/* Visual Blueprint */}
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center border border-purple-500/20 group-hover:shadow-[0_0_10px_rgba(168,85,247,0.3)] transition-all">
                      <Network size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-100 uppercase tracking-widest">System Architecture Blueprint</h3>
                  </div>
                  
                  <div className="bg-black/60 rounded-xl p-6 border border-zinc-800 font-mono text-xs md:text-sm overflow-x-auto relative min-h-[300px] flex items-center">
                    <div className="absolute top-0 right-0 p-2 text-[10px] text-zinc-700 uppercase font-bold">Logic Schema v1.0</div>
                    <pre className="text-cyan-100/70 leading-relaxed whitespace-pre">
                      {project.caseStudy.databaseSchema.replace(/```[a-z]*\n|```/g, '')}
                    </pre>
                  </div>
                </div>

                {/* Business Context Explanation */}
                <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-cyan-400 uppercase tracking-[0.2em]">Intelligent Workflow Logic</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      This architectural layout proves the underlying engineering logic designed to maximize system performance and user conversion.
                    </p>
                  </div>

                  <ul className="space-y-4">
                    {project.caseStudy.logicExplanation?.map((point, idx) => (
                      <li key={idx} className="flex gap-3 text-sm">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" />
                        <span className="text-slate-300 leading-relaxed">{point}</span>
                      </li>
                    )) || (
                      <li className="flex gap-3 text-sm">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" />
                        <span className="text-slate-300 leading-relaxed">Ensures data integrity and system stability across all operational nodes.</span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>

            {/* Business Impact */}
            <div className="md:col-span-2 p-8 rounded-2xl bg-gradient-to-br from-cyan-900/20 via-zinc-900/80 to-magenta-900/10 border border-cyan-500/30 backdrop-blur-sm group hover:border-cyan-400 transition-all">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center mb-6 border border-teal-500/20 group-hover:shadow-[0_0_15px_rgba(20,184,166,0.4)] transition-all">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-cyan-400 uppercase tracking-widest font-black">Quantifiable Impact</h3>
              <p className="text-slate-200 text-lg font-medium leading-relaxed">
                {project.caseStudy.businessImpact}
              </p>
              
              <div className="mt-8 flex flex-wrap gap-4">
                {project.metrics.map((metric, i) => (
                  <div key={i} className="px-4 py-2 bg-zinc-950/80 rounded-lg border border-zinc-800 text-sm text-cyan-400 font-mono font-bold hover:border-cyan-500/50 transition-colors">
                    &gt; {metric}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Secondary Images Gallery */}
        {project.images && project.images.length > 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {project.images.slice(1).map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative aspect-video rounded-2xl overflow-hidden border border-zinc-800 shadow-lg cursor-zoom-in hover:scale-[1.03] transition-all duration-200 hover:border-cyan-500/40 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                onClick={() => setActiveImage(img)}
              >
                <Image src={img} alt={`${project.title} screenshot ${i+2}`} fill className="object-cover hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-zinc-950/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
            onClick={() => setActiveImage(null)}
          >
            <button 
              className="absolute top-6 right-6 p-2 rounded-full bg-zinc-800/50 text-white hover:bg-cyan-500 hover:text-black transition-all z-[110] border border-zinc-700"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImage(null);
              }}
            >
              <X size={24} />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-7xl max-h-[85vh] aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <Image 
                src={activeImage} 
                alt="Enlarged screenshot" 
                fill 
                className="object-contain rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.5)]"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.main>
  );
}
