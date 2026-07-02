"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ChevronUp, Github, Linkedin, MessageSquare } from "lucide-react";
import { navItems, profile, socials } from "@/data/site-data";

export function UnifiedFooter() {
  const currentYear = new Date().getFullYear();

  // Encodes a custom subject line automatically
  const emailSubject = encodeURIComponent("Project Inquiry / Job Opportunity - Full-Stack Systems Engineer");

  return (
    <footer id="contact" className="relative mt-20 pb-12 overflow-hidden border-t border-zinc-800/50 bg-[#070a0f]">
      {/* Grid Background Line Pattern (matches the site aesthetic) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '72px 72px' }} 
      />

      <div className="container-wide relative z-10 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* LEFT COLUMN / ACTION ZONE (~50%) */}
          <motion.div 
            className="lg:col-span-6 space-y-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 text-[10px] font-black tracking-[0.2em] text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 rounded">
                CONTACT
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-white leading-[1.1]">
                Let us build <br className="hidden md:block" /> something useful.
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed max-w-lg">
                Send a project brief, automation idea, or role inquiry. I can help with database-backed apps, workflow automation, and reliable technical support for operations-heavy teams.
              </p>
            </div>

            {/* Direct Contact Details - Horizontal Layout */}
            <div className="flex flex-wrap gap-x-8 gap-y-6 pt-4">
              <a 
                href={`mailto:${profile.email}?subject=${emailSubject}`}
                className="group flex items-center gap-3 text-zinc-300 hover:text-cyan-400 transition-colors"
              >
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 group-hover:border-cyan-500/50 transition-colors">
                  <Mail size={18} className="text-cyan-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Email</span>
                  <span className="text-sm font-mono">{profile.email}</span>
                </div>
              </a>

              <a 
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="group flex items-center gap-3 text-zinc-300 hover:text-cyan-400 transition-colors"
              >
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 group-hover:border-cyan-500/50 transition-colors">
                  <Phone size={18} className="text-cyan-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Phone</span>
                  <span className="text-sm font-mono">{profile.phone}</span>
                </div>
              </a>

              <div className="group flex items-center gap-3 text-zinc-300">
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                  <MapPin size={18} className="text-cyan-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Location</span>
                  <span className="text-sm font-mono">{profile.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN / NAVIGATION & ROLES (~50%) */}
          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
            
            {/* Sub-column A: Quick Links */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] opacity-50">Navigation</h3>
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <a 
                    key={item.id} 
                    href={`#${item.id}`}
                    className="text-zinc-400 hover:text-cyan-400 font-bold transition-all hover:translate-x-1 inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.label}
                  </a>
                ))}
              </nav>
            </motion.div>

            {/* Sub-column B: Professional Focus */}
            <motion.div 
              className="lg:col-span-2 space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="space-y-4">
                <h3 className="text-lg font-black text-white tracking-tight">{profile.name}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {profile.availability}
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-black text-emerald-500 uppercase tracking-wider">Available for Work</span>
                </div>
              </div>

              {/* Sub-column C: Socials/Code */}
              <div className="pt-4 flex items-center gap-4">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a 
                    key={label} 
                    href={href} 
                    aria-label={label}
                    className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-cyan-500/50 hover:bg-zinc-800 transition-all duration-300"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM STRIP */}
        <div className="mt-20 pt-8 border-t border-zinc-800/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-zinc-500 text-xs font-medium">
              © {currentYear} • Engineered by {profile.name.split(' ')[0]}
            </span>
            <div className="h-4 w-[1px] bg-zinc-800 hidden md:block" />
            <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest hidden md:block">
              Built with Next.js & AI
            </span>
          </div>

          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-3 text-zinc-400 hover:text-white transition-colors"
          >
            <span className="text-xs font-black uppercase tracking-widest">Back to top</span>
            <span className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 transition-all">
              <ChevronUp size={20} className="group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
