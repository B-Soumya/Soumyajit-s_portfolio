"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import Section from "./Section";

function ProjectCard({ p, index }: { p: (typeof PROFILE.projects)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setTilt({ rx: (0.5 - y) * 12, ry: (x - 0.5) * 12 });
    setGlow({ x: x * 100, y: y * 100 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: (index % 3) * 0.12, duration: 0.7 }}
      style={{ perspective: 900 }}
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform .18s ease",
          // @ts-expect-error css var
          "--accent": p.accent,
          "--gx": `${glow.x}%`,
          "--gy": `${glow.y}%`,
        }}
        className="glass scanline group relative h-full overflow-hidden p-6 hover:border-[color:var(--accent)]"
      >
        {/* cursor glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-20"
          style={{ background: `radial-gradient(320px circle at var(--gx) var(--gy), var(--accent), transparent 65%)` }}
        />
        <div className="mb-1 flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold text-white">{p.title}</h3>
          <span className="shrink-0 rounded-full border border-white/10 bg-white/[.05] px-2.5 py-1 font-mono text-[10px] text-slate-300">
            {p.metric}
          </span>
        </div>
        <div className="mb-3 font-mono text-[11px] uppercase tracking-[.14em]" style={{ color: p.accent }}>
          {p.subtitle}
        </div>
        <p className="text-sm leading-relaxed text-slate-400">{p.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span key={t} className="rounded-full border border-white/10 bg-white/[.04] px-2.5 py-1 font-mono text-[10px] text-slate-300 transition group-hover:border-[color:var(--accent)]">
              {t}
            </span>
          ))}
        </div>
        {"links" in p && (
          <div className="mt-4 flex flex-wrap gap-4">
            {(p as unknown as { links: { label: string; url: string }[] }).links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] font-bold tracking-wide hover:underline"
                style={{ color: p.accent }}
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" num="03" kicker="Chapter 03 · Things I've built" title="Featured Systems">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROFILE.projects.map((p, i) => (
          <ProjectCard key={p.title} p={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
