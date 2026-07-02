"use client";

import React from "react";

const logos = [
  // Core Engineering Stack
  { name: "PHP", slug: "php", color: "777BB4" },
  { name: "MySQL", slug: "mysql", color: "4479A1" },
  { name: "PostgreSQL", slug: "postgresql", color: "4169E1" },
  { name: "Node.js", slug: "nodedotjs", color: "5FA04E" },
  { name: "JavaScript", slug: "javascript", color: "F7DF1E" },
  { name: "TypeScript", slug: "typescript", color: "3178C6" },
  { name: "Next.js", slug: "nextdotjs", color: "FFFFFF" },
  { name: "React", slug: "react", color: "61DAFB" },
  { name: "Tailwind CSS", slug: "tailwindcss", color: "06B6D4" },
  { name: "Bootstrap", slug: "bootstrap", color: "7952B3" },
  { name: "GitHub", slug: "github", color: "181717" },
  { name: "Arduino", slug: "arduino", color: "00979D" },
  // Advanced AI & Dev Tools
  { name: "Cursor", slug: "cursor", color: "5555FF" },
  { name: "Claude", slug: "anthropic", color: "FBF0DF" },
  { name: "Gemini", slug: "googlegemini", color: "8E75FF" },
  { name: "ChatGPT", slug: "openai", color: "412991" },
  { name: "DeepSeek", slug: "deepseek", color: "4D6BFE" },
  // Operational Pipeline & Enterprise Automation
  { name: "n8n", slug: "n8n", color: "FF6C37" },
  { name: "Zapier", slug: "zapier", color: "FF4A00" },
  { name: "Make", slug: "make", color: "A124F1" },
  { name: "HubSpot", slug: "hubspot", color: "FF7A59" },
  { name: "Airtable", slug: "airtable", color: "18BFFF" },
  { name: "Stripe", slug: "stripe", color: "635BFF" },
];

export function SkillsSection() {
  return (
    <section id="skills" className="w-full py-20 overflow-hidden bg-slate-950/50">
      <div className="container-wide mb-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-3">
          My Tech Stack
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100 tracking-tight">
          Tools I use to build systems.
        </h2>
      </div>

      <div 
        className="relative flex w-full overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, white 20%, white 80%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, white 20%, white 80%, transparent)",
        }}
      >
        <div className="flex animate-marquee whitespace-nowrap py-8">
          {/* First set of logos */}
          {logos.map((logo, index) => (
            <div
              key={`${logo.slug}-${index}`}
              className="mx-6 p-6 flex flex-col items-center justify-center gap-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 transition-all duration-300 ease-out hover:scale-110 hover:-translate-y-2 hover:z-10 hover:ring-2 hover:ring-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] group min-w-[140px]"
            >
              <div className="relative w-14 h-14 flex items-center justify-center transition-all">
                <img
                  src={`https://cdn.simpleicons.org/${logo.slug}/${logo.color}`}
                  alt={`${logo.name} logo`}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 group-hover:text-cyan-400 transition-colors">
                {logo.name}
              </span>
            </div>
          ))}
          {/* Duplicate set for seamless looping */}
          {logos.map((logo, index) => (
            <div
              key={`${logo.slug}-dup-${index}`}
              className="mx-6 p-6 flex flex-col items-center justify-center gap-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 transition-all duration-300 ease-out hover:scale-110 hover:-translate-y-2 hover:z-10 hover:ring-2 hover:ring-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] group min-w-[140px]"
            >
              <div className="relative w-14 h-14 flex items-center justify-center transition-all">
                <img
                  src={`https://cdn.simpleicons.org/${logo.slug}/${logo.color}`}
                  alt={`${logo.name} logo`}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 group-hover:text-cyan-400 transition-colors">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
