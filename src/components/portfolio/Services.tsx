"use client";

import { motion } from "framer-motion";
import {
  Layers,
  Bot,
  Cpu,
  Paintbrush,
  LayoutDashboard,
  Network,
  Database,
  Workflow
} from "lucide-react";
import { servicesList } from "@/data/site-data";

const icons = [Layers, Workflow, Bot, Paintbrush, LayoutDashboard, Network, Database, Cpu];

export function ServicesSection() {
  return (
    <section id="services" className="section relative scroll-mt-28" style={{ zIndex: 2 }}>
      <div className="container-wide">
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.45 }}
        >
          Services
        </motion.h2>
        <motion.p
          className="section-sub"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          From greenfield MVPs to automation programs—focused delivery with communication you can rely on.
        </motion.p>

        <div className="layout-services-grid">
          {servicesList.map((s, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.article
                key={s.title}
                className="glass-panel rounded-2xl p-6"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6%" }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                whileHover={{
                  translateY: -5,
                  boxShadow: "0 0 32px rgba(250, 204, 21, 0.15)"
                }}
              >
                <div
                  className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{
                    background: "rgba(250,204,21,0.09)",
                    border: "1px solid rgba(250,204,21,0.25)",
                    color: "var(--accent)"
                  }}
                >
                  <Icon size={22} aria-hidden />
                </div>
                <h3 className="m-0 text-base font-bold">{s.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {s.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
