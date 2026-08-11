"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { Project } from "@/data/site-data";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [currentImgIdx, setCurrentImgIdx] = useState(0);
  const hasImages = project.images && project.images.length > 0;

  // Carousel sliding mechanics
  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!project.images) return;
    setCurrentImgIdx((prev) => (prev === project.images!.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!project.images) return;
    setCurrentImgIdx((prev) => (prev === 0 ? project.images!.length - 1 : prev - 1));
  };

  return (
    <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl overflow-hidden shadow-xl flex flex-col h-full group transition-all duration-300 hover:border-slate-700/80">

      {/* ==================== SCREENSHOT CAROUSEL PANEL ==================== */}
      <div className="relative w-full h-[220px] bg-slate-950 flex items-center justify-center overflow-hidden border-b border-slate-900">
        {hasImages ? (
          <>
            <Image
              src={project.images![currentImgIdx]}
              alt={`${project.title} screenshot view`}
              fill
              priority
              className="object-cover transition-transform duration-500 group-hover:scale-102"
            />

            {/* Show slider navigation controls only if there are multiple images */}
            {project.images!.length > 1 && (
              <>
                <button 
                  onClick={handlePrev}
                  className="absolute left-2.5 p-1.5 rounded-full bg-slate-950/80 border border-slate-800/80 text-slate-400 hover:text-slate-100 transition-colors z-10 backdrop-blur-sm"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={16} />
                </button>
                <button 
                  onClick={handleNext}
                  className="absolute right-2.5 p-1.5 rounded-full bg-slate-950/80 border border-slate-800/80 text-slate-400 hover:text-slate-100 transition-colors z-10 backdrop-blur-sm"
                  aria-label="Next image"
                >
                  <ChevronRight size={16} />
                </button>

                {/* Visual Dot Indicators tracking index position */}
                <div className="absolute bottom-3 flex gap-1 z-10 bg-slate-950/40 px-2 py-1 rounded-full backdrop-blur-sm">
                  {project.images!.map((_, idx) => (
                    <span 
                      key={idx} 
                      className={`w-1.5 h-1.5 rounded-full transition-all ${idx === currentImgIdx ? 'bg-cyan-400 w-3' : 'bg-slate-500/60'}`}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          /* Clean temporary fallback if a project doesn't have images yet */
          <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-950 flex flex-col items-center justify-center p-6 text-center">
            <project.icon className="w-10 h-10 mb-2" style={{ color: project.accent }} />
            <span className="text-slate-500 text-xs font-mono uppercase tracking-widest">System Engine Running</span>
          </div>
        )}
      </div>

      {/* ==================== CARD BODY CONTENT ==================== */}
      <div className="p-6 flex flex-col flex-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500" style={{ color: project.accent }}>
          {project.category}
        </span>
        <h3 className="text-xl font-bold text-slate-100 mt-1 transition-colors group-hover:text-cyan-400">
          {project.title}
        </h3>
        <p className="text-sm text-slate-400 mt-2.5 mb-5 leading-relaxed flex-1">
          {project.summary}
        </p>

        {/* Tech Stack badging strip loops */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.stack.map((tech) => (
            <span key={tech} className="px-2 py-0.5 bg-slate-950 text-slate-400 border border-slate-800/60 text-xs font-mono rounded">
              {tech}
            </span>
          ))}
        </div>

        {/* Metrics/Highlights list loops */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.metrics.map((metric) => (
            <span key={metric} className="inline-flex items-center text-xs text-slate-300 bg-slate-800/30 border border-slate-800/40 px-2.5 py-1 rounded-md">
              {metric}
            </span>
          ))}
        </div>

        {/* ==================== INTERACTIVE LINKS (FOOTER) ==================== */}
        <div className="mt-auto pt-4 border-t border-slate-800/40 flex items-center justify-between">
          <Link 
            href={`/projects/${project.id}`} 
            className="inline-flex items-center gap-2 text-base font-bold text-cyan-400 hover:text-cyan-300 transition-all duration-200 group/link"
          >
            <span className="underline-offset-4 decoration-cyan-400/40 group-hover/link:underline">Read Case Study</span>
            <ArrowUpRight size={18} className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>
        </div>
      </div>

    </div>
  );
}
