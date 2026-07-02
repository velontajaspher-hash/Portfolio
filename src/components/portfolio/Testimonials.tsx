"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/site-data";

export function TestimonialsSection() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(
      () => setI((p) => (p + 1) % testimonials.length),
      6000
    );
    return () => window.clearInterval(id);
  }, []);

  const active = testimonials[i];

  return (
    <section id="testimonials" className="section relative scroll-mt-28" style={{ zIndex: 2 }}>
      <div className="container-wide">
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.45 }}
        >
          Testimonials
        </motion.h2>
        <motion.p
          className="section-sub"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          Carousel of collaboration notes—swap in anonymized endorsements anytime.
        </motion.p>

        <div style={{ position: "relative", marginInline: "auto", maxWidth: "48rem" }}>
          <div className="glass-panel rounded-3xl" style={{ padding: "clamp(2rem, 5vw, 3rem)" }}>
            <Quote style={{ marginBottom: "1.35rem", color: "rgba(250,204,21,0.72)" }} aria-hidden size={42} />

            <AnimatePresence mode="wait">
              <motion.blockquote
                key={active.author + active.quote.slice(0, 12)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="m-0"
              >
                <p
                  style={{
                    color: "var(--text-primary)",
                    margin: 0,
                    fontSize: "clamp(1.125rem, 2.75vw, 1.65rem)",
                    fontWeight: 600,
                    lineHeight: 1.35
                  }}
                >
                  “{active.quote}”
                </p>
                <footer style={{ marginTop: "1.5rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>
                  — {active.author}
                  <span
                    style={{
                      display: "block",
                      fontSize: "0.8125rem",
                      fontWeight: 400,
                      opacity: 0.88,
                      marginTop: 4
                    }}
                  >
                    {active.role}
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            <div
              role="tablist"
              aria-label="Testimonial dots"
              style={{ marginTop: "2.35rem", display: "flex", justifyContent: "center", gap: "0.4rem", flexWrap: "wrap" }}
            >
              {testimonials.map((t, idx) => (
                <button
                  key={`dot-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={idx === i}
                  className="rounded-full border-0 p-0"
                  style={{
                    height: 10,
                    width: idx === i ? 40 : 10,
                    background:
                      idx === i ? "var(--accent)" : "rgba(148,163,184,0.35)",
                    boxShadow:
                      idx === i ? "0 0 16px rgba(250,204,21,0.35)" : "none",
                    cursor: "pointer"
                  }}
                  aria-label={`Show testimonial ${idx + 1}`}
                  onClick={() => setI(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
