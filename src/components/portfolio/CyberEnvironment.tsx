"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export function CyberRobot() {
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const eyeRef = useRef<SVGGElement>(null);

  useEffect(() => {
    setMounted(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      if (typeof window === "undefined" || !eyeRef.current) return;
      
      const rect = eyeRef.current.getBoundingClientRect();
      if (!rect || rect.width === 0) return;

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const angle = Math.atan2(dy, dx);
      const distance = Math.min(6, Math.hypot(dx, dy) / 25);
      
      const newX = Math.cos(angle) * distance;
      const newY = Math.sin(angle) * distance;

      // Final NaN safety guard
      setMousePos({
        x: isNaN(newX) ? 0 : newX,
        y: isNaN(newY) ? 0 : newY
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!mounted) return null;

  return (
    <motion.div 
      className="fixed right-[-40px] bottom-[-40px] z-0 opacity-40 pointer-events-none hidden lg:block"
      animate={{ y: [0, -15, 0] }}
      transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
    >
      {/* Robot Chassis */}
      <svg width="400" height="400" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Head Housing */}
        <path d="M40 80 L60 40 L140 40 L160 80 L150 140 L50 140 Z" fill="#18181b" stroke="#155e75" strokeWidth="2" />
        <path d="M60 45 L140 45 L155 80 L145 135 L55 135 L45 80 Z" fill="#09090b" opacity="0.5" />
        
        {/* Eye Sockets */}
        <rect x="65" y="75" width="30" height="20" rx="4" fill="#0c4a6e" stroke="#0891b2" strokeWidth="1" />
        <rect x="105" y="75" width="30" height="20" rx="4" fill="#0c4a6e" stroke="#0891b2" strokeWidth="1" />
        
        {/* Optical Nodes (Irises) */}
        <g ref={eyeRef}>
          {/* Left Eye */}
          <motion.circle 
            cx={80 + mousePos.x} 
            cy={85 + mousePos.y} 
            r="4" 
            fill="#22d3ee" 
            className="shadow-[0_0_15px_rgba(34,211,238,0.8)]" 
          />
          <motion.circle 
            cx={80 + mousePos.x} 
            cy={85 + mousePos.y} 
            r="6" 
            stroke="#f472b6" 
            strokeWidth="0.5" 
            opacity="0.5" 
          />
          
          {/* Right Eye */}
          <motion.circle 
            cx={120 + mousePos.x} 
            cy={85 + mousePos.y} 
            r="4" 
            fill="#22d3ee" 
            className="shadow-[0_0_15px_rgba(34,211,238,0.8)]" 
          />
          <motion.circle 
            cx={120 + mousePos.x} 
            cy={85 + mousePos.y} 
            r="6" 
            stroke="#f472b6" 
            strokeWidth="0.5" 
            opacity="0.5" 
          />
        </g>

        {/* Neck / Wires */}
        <path d="M85 140 V160" stroke="#155e75" strokeWidth="4" />
        <path d="M115 140 V160" stroke="#155e75" strokeWidth="4" />
        <path d="M70 140 Q100 180 130 140" stroke="#701a75" strokeWidth="1" opacity="0.4" />
      </svg>
    </motion.div>
  );
}

export function CyberBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="fixed inset-0 z-[-1] bg-zinc-950" />;
  }

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-zinc-950">
      {/* Matrix Grid */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `linear-gradient(#155e75 1px, transparent 1px), linear-gradient(90deg, #155e75 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Binary Stream (Faint) */}
      <div className="absolute inset-0 flex justify-around opacity-[0.03] text-[10px] font-mono text-slate-500 overflow-hidden leading-none select-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -1000 }}
            animate={{ y: 1000 }}
            transition={{ repeat: Infinity, duration: 15 + i * 2, ease: "linear" }}
            className="whitespace-pre"
          >
            {Array.from({ length: 100 }).map(() => Math.round(Math.random())).join('\n')}
          </motion.div>
        ))}
      </div>

      {/* Laser Rules */}
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-0 w-px h-full bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent" />
        <div className="absolute left-3/4 top-0 w-px h-full bg-gradient-to-b from-transparent via-magenta-500/10 to-transparent" />
        <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent" />
      </div>

      {/* Ambient Glows */}
      <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-cyan-900/10 blur-[120px]" />
      <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-magenta-900/5 blur-[120px]" />
    </div>
  );
}
