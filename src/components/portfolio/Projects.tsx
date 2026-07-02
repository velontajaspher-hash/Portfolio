"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, ProjectCategory } from "@/data/site-data";
import { ProjectCard } from "../ProjectCard";

type FilterOption = "all" | ProjectCategory;

const categories: { label: string; value: FilterOption }[] = [
  { label: "All Projects", value: "all" },
  { label: "Web Systems", value: "web-system" },
  { label: "Landing Pages", value: "landing-page" },
  { label: "Hardware Integrations", value: "hardware" },
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="section section-muted py-20 lg:py-32">
      <div className="container-wide max-w-7xl mx-auto px-4">
        
        {/* Section Typography Intro Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div
            className="section-intro"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-12%" }}
            transition={{ duration: 0.45 }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-3">
              Featured projects
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 tracking-tight">
              Systems built for real operational work.
            </h2>
            <p className="text-base text-slate-400 mt-3 max-w-2xl leading-relaxed">
              Each project is designed around a business process: capture the data,
              reduce manual steps, and make the next action obvious.
            </p>
          </motion.div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2 bg-slate-900/50 p-1.5 rounded-xl border border-slate-800/50 backdrop-blur-sm">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveFilter(cat.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeFilter === cat.value
                    ? "bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-800"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Grid Container mapping your custom project cards */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layoutId={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

export default ProjectsSection;
