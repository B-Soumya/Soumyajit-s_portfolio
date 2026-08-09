"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" num="01" kicker="Chapter 01 · Curiosity to systems" title="About Me">
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="glass relative overflow-hidden p-7 md:p-9">
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet/20 blur-3xl" />
          {PROFILE.about.map((p) => (
            <p key={p.slice(0, 24)} className="mb-4 leading-relaxed text-slate-300 last:mb-0">
              {p}
            </p>
          ))}
          <div className="mt-6 flex flex-wrap gap-4 font-mono text-[11px] text-slate-500">
            <span>📍 {PROFILE.location}</span>
            <span>🎓 MSc Biostatistics</span>
            <span>🟢 Lean · GB Certified</span>
          </div>
        </div>

        <div className="space-y-4">
          {PROFILE.beliefs.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ x: 6 }}
              className="glass-soft border-l-2 border-l-cyan p-5"
            >
              <div className="mb-1 text-mag">✳</div>
              <div className="font-bold text-slate-100">{b.title}</div>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-400">{b.body}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* education + honors strip */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {PROFILE.education.map((e, i) => (
          <motion.div
            key={e.school}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-soft p-5"
          >
            <div className="text-sm font-bold text-slate-100">🎓 {e.degree}</div>
            <div className="mt-0.5 text-[13px] text-violet">{e.school}</div>
            <div className="mt-1 font-mono text-[10px] text-slate-500">
              {e.period}{e.note ? ` · ${e.note}` : ""}
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {[...PROFILE.honors, ...PROFILE.certifications].map((h) => (
          <span key={h} className="rounded-full border border-white/10 bg-white/[.04] px-3.5 py-1.5 font-mono text-[10.5px] text-slate-400">
            🏅 {h}
          </span>
        ))}
      </div>
    </Section>
  );
}
