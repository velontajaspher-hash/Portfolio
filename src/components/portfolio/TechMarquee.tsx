"use client";

import { motion } from "framer-motion";
import { techMarquee } from "@/data/site-data";

function Row({ suffix }: { suffix: string }) {
  return (
    <>
      {techMarquee.map((t) => (
        <div
          key={`${t.label}-${suffix}`}
          className="glass-panel flex shrink-0 items-center gap-3 rounded-full px-5 py-3 transition hover:shadow-[0_0_24px_rgba(250,204,21,0.25)]"
          style={{ borderColor: "rgba(250,204,21,0.2)" }}
        >
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{
              background: t.color,
              boxShadow: `0 0 12px ${t.color}88`
            }}
          />
          <span className="text-sm font-semibold tracking-wide">{t.label}</span>
        </div>
      ))}
    </>
  );
}

export function TechMarqueeSection() {
  return (
    <section id="tech-stack" className="section relative scroll-mt-28" style={{ zIndex: 2 }}>
      <div className="container-wide mb-6">
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.45 }}
        >
          Tech Stack
        </motion.h2>
        <motion.p
          className="section-sub"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          Languages and frameworks in motion—pause on hover to explore.
        </motion.p>
      </div>

      <div className="relative overflow-hidden py-2" aria-label="Scrolling technologies">
        <div className="marquee-track">
          <Row suffix="a" />
          <Row suffix="b" />
        </div>
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: "0 auto 0 0",
            width: "6rem",
            background:
              "linear-gradient(to right, var(--bg-deep), transparent)",
            pointerEvents: "none"
          }}
        />
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: "0 0 0 auto",
            width: "6rem",
            background:
              "linear-gradient(to left, var(--bg-deep), transparent)",
            pointerEvents: "none"
          }}
        />
      </div>
    </section>
  );
}
