"use client";

import { useEffect, useRef, useState } from "react";
import Typed from "typed.js";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Download, Mail, ShieldCheck, Workflow } from "lucide-react";
import { processHighlights, profile } from "@/data/site-data";

export function Hero() {
  const typedTarget = useRef<HTMLSpanElement>(null);
  // State engine to handle our 3-second rotation flip
  const [showPhoto, setShowPhoto] = useState(false);

  // 1. Typed.js text looping hook
  useEffect(() => {
    if (!typedTarget.current) return;

    const typed = new Typed(typedTarget.current, {
      strings: profile.typedRoles,
      typeSpeed: 48,
      backSpeed: 26,
      backDelay: 1200,
      loop: true,
      smartBackspace: true
    });

    return () => typed.destroy();
  }, []);

  // 2. Automated 3-Second Rotator Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setShowPhoto((prev) => !prev);
    }, 3500); // 3.5 seconds gives the viewer plenty of time to read before fading
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative w-full overflow-hidden py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Intro Text Typography Content */}
        <motion.div
          className="relative z-20 flex flex-col justify-center"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-3">
            Full-stack systems and automation
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-100 tracking-tight leading-tight">
            Hi, I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">{profile.name}</span>.
          </h1>
          <p className="text-lg md:text-xl text-slate-200 font-medium mt-4 mb-6">
            I work as a <span ref={typedTarget} className="text-cyan-400" aria-live="polite" />
          </p>
          <p className="text-base text-slate-400 leading-relaxed max-w-lg mb-8">
            {profile.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#projects" className="inline-flex items-center gap-2 px-5 py-3 bg-cyan-500 text-slate-950 font-semibold rounded-lg hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/25">
              View projects <ArrowRight size={18} />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-5 py-3 border border-slate-800 text-slate-300 font-medium rounded-lg hover:bg-slate-900 transition-colors bg-slate-950/40 backdrop-blur-sm">
              <Mail size={18} /> Contact me
            </a>
            <a href={profile.resumeUrl} download className="p-3 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-900 transition-colors bg-slate-950/40 backdrop-blur-sm" aria-label="Download resume">
              <Download size={19} />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Rotational Canvas with clean Framed Animations */}
        <div className="relative flex flex-col justify-center items-center w-full min-h-[440px]">
          
          <AnimatePresence mode="wait">
            {!showPhoto ? (
              /* LAYER A: THE CODES/TERMINAL SCREEN CARD */
              <motion.div
                key="terminal-card"
                className="w-full flex flex-col gap-4 max-w-[500px] h-[350px] md:h-[400px]"
                initial={{ opacity: 0, scale: 0.96, rotateY: -10 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.96, rotateY: 10 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
              >
                {/* Changed h-[290px]/h-[336px] to a flexible flex-1 to prevent the chips from getting cut off */}
                <div className="w-full flex-1 bg-slate-950/90 border border-slate-800/80 rounded-xl p-5 shadow-2xl backdrop-blur-md flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1.5 mb-4 border-b border-slate-900 pb-3">
                      <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                      <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    </div>
                    <div className="font-mono text-xs md:text-sm space-y-2.5 leading-relaxed tracking-wide">
                      <p className="text-slate-400">
                        <span className="text-cyan-500/80">$</span> build workflow --stack full
                      </p>
                      <p className="text-slate-200">
                        <span className="text-teal-400 font-semibold">api</span> connected to CRM webhook
                      </p>
                      <p className="text-slate-200">
                        <span className="text-purple-400 font-semibold">db</span> synced sales and inventory tables
                      </p>
                      <p className="text-slate-200">
                        <span className="text-pink-400 font-semibold">zap</span> routed customer follow-up
                      </p>
                    </div>
                  </div>
                </div>

                {/* Removed the fixed height wrapper from here so the chips wrap natively below the terminal window */}
                <div className="w-full flex flex-wrap gap-2">
                  {processHighlights.map(({ label, icon: Icon }) => (
                    <div className="inline-flex items-center gap-2 px-3 py-2 bg-slate-900/90 border border-slate-800/60 rounded-lg text-xs font-medium text-slate-300 backdrop-blur-md shadow-md" key={label}>
                      <Icon size={16} className="text-cyan-400" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
           ) : (
              /* LAYER B: THE CLEAN HEADSHOT PHOTO CARD */
              <motion.div
                key="photo-card"
                // Balanced height footprint matching Layer A precisely
                className="w-full relative flex items-center justify-center max-w-[500px] h-[350px] md:h-[400px] mb-[0px] rounded-2xl p-1 bg-gradient-to-b from-slate-800 to-slate-900/40 border border-slate-800 shadow-2xl overflow-hidden"
                initial={{ opacity: 0, scale: 0.96, rotateY: -10 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.96, rotateY: 10 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
              >
                {profile.avatar && (
                  <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-950">
                    <Image
                      src={profile.avatar}
                      alt={profile.name}
                      fill
                      priority
                      // 3. Changed back to object-cover to completely eliminate blank gaps
                      // 4. Combined with object-[center_18%] to force the crop camera down so your head is 100% safe!
                      className="object-cover object-[center_18%]" 
                    />
                    {/* Soft ambient frame vignette shadow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Persistent Bottom Status Indicators: Always visible on screen */}
          <div className="w-full grid grid-cols-2 gap-3 mt-4 z-10">
            <div className="flex items-center gap-2.5 p-3.5 bg-slate-900/90 border border-slate-800/60 rounded-xl backdrop-blur-md text-slate-300 shadow-md">
              <ShieldCheck size={20} className="text-teal-400" />
              <span className="text-xs md:text-sm font-medium">Reliable handoff</span>
            </div>
            <div className="flex items-center gap-2.5 p-3.5 bg-slate-900/90 border border-slate-800/60 rounded-xl backdrop-blur-md text-slate-300 shadow-md">
              <Workflow size={20} className="text-purple-400" />
              <span className="text-xs md:text-sm font-medium">Automation-ready</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
