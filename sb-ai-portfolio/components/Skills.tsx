"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import Section from "./Section";

const SkillCloud = dynamic(() => import("./SkillCloud"), { ssr: false });

export default function Skills() {
  return (
    <Section id="skills" num="02" kicker="Chapter 02 · The toolkit" title="Skills Matrix">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          {PROFILE.skillGroups.map((g) => (
            <div key={g.name} className="mb-7">
              <div className="mb-4 font-mono text-xs font-bold uppercase tracking-[.28em] text-mag">
                ▸ {g.name}
              </div>
              {g.skills.map(([name, pct], i) => (
                <div key={name} className="mb-3.5">
                  <div className="mb-1.5 flex justify-between text-[13px]">
                    <span className="text-slate-300">{name}</span>
                    <span className="font-mono text-cyan">{pct}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/[.06]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: i * 0.07, ease: [0.2, 0.8, 0.2, 1] }}
                      className="relative h-full rounded-full bg-gradient-to-r from-cyan to-mag shadow-[0_0_10px_rgba(34,211,238,.5)]"
                    >
                      <span className="absolute inset-0 animate-[shimmerX_2.6s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="glass-soft flex flex-col justify-center overflow-hidden">
          <SkillCloud />
        </div>
      </div>
      <style jsx global>{`
        @keyframes shimmerX {
          0% { transform: translateX(-100%); }
          55%, 100% { transform: translateX(100%); }
        }
      `}</style>
    </Section>
  );
}
