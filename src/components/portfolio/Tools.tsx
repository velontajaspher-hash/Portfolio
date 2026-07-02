"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";
import { toolsShowcase } from "@/data/site-data";

export function ToolsSection() {
  const uid = useId();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="tools" className="section relative scroll-mt-28" style={{ zIndex: 2 }}>
      <div className="container-wide">
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.45 }}
        >
          Tools & Platforms
        </motion.h2>
        <motion.p
          className="section-sub"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          Automation, design, APIs, and cloud—the platforms I rely on daily. Hover icons for descriptions.
        </motion.p>

        <div className="layout-tools-grid">
          {toolsShowcase.map((tool, idx) => {
            const tooltipId = `${uid}-tip-${tool.name}`;
            return (
              <motion.div
                key={tool.name}
                layout
                className="glass-panel relative rounded-2xl p-5 text-center"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.5rem"
                }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6%" }}
                transition={{ duration: 0.38, delay: idx * 0.03 }}
                onMouseEnter={() => setHovered(tool.name)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(tool.name)}
                onBlur={() => setHovered(null)}
                whileHover={{
                  scale: 1.035,
                  boxShadow: "0 0 28px rgba(250, 204, 21, 0.18)"
                }}
                role="article"
                aria-describedby={tooltipId}
                tabIndex={0}
              >
                <motion.div
                  className="relative flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-black"
                  style={{
                    background: `${tool.hue}22`,
                    border: `1px solid ${tool.hue}55`,
                    color: tool.hue === "#ffffff" ? "#0f172a" : tool.hue,
                    boxShadow:
                      hovered === tool.name ? `0 0 26px ${tool.hue}44` : "none"
                  }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4 + idx * 0.1,
                    ease: "easeInOut"
                  }}
                >
                  {tool.name.slice(0, 2).toUpperCase()}
                </motion.div>
                <p className="m-0 text-sm font-bold">{tool.name}</p>
                <p
                  id={tooltipId}
                  className={`m-0 text-xs transition-opacity duration-300 ${
                    hovered === tool.name ? "opacity-100" : "opacity-60"
                  }`}
                  style={{ color: "var(--text-muted)" }}
                >
                  {tool.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
