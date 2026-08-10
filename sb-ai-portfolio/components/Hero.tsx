"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

const ROLES = ["Data Scientist", "Data Engineer", "AI Developer",
               "RAG Architect", "Prompt Engineer", "GenAI Engineer",
               "Pricing Specialist", "Business Analyst", "Data Analyst"];

/** Centered hero: name, transparent cut-out portrait floating in the middle,
 *  rotating role. Stat cards render right after (StatsBar). */
export default function Hero() {
  const [ri, setRi] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [flip, setFlip] = useState(0); // coin-toss rotation
  useEffect(() => {
    const t = setInterval(() => setRi((r) => (r + 1) % ROLES.length), 2400);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    // toss the coin: always lands HEADS (photo), then flips to the other
    // face every 120s, alternating photo <-> monogram.
    const t = setTimeout(() => setFlip(360 * 5), 120);   // settle on heads
    const iv = setInterval(() => setFlip((d) => d + 180), 120000);
    return () => { clearTimeout(t); clearInterval(iv); };
  }, []);

  const onTilt = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 16 });
  };

  return (
    <section
      id="top"
      className="relative mx-auto grid min-h-[100svh] max-w-6xl grid-cols-1 items-center gap-10 overflow-hidden px-5 pt-24 md:grid-cols-[0.9fr_1.1fr] md:gap-12 md:pt-20 [perspective:1100px]"
      onMouseMove={onTilt}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      <div className="grid-bg pointer-events-none absolute inset-0" />

      {/* LEFT: circular animated portrait */}
      <div className="relative z-10 flex items-center justify-center">
        <div className="absolute left-1/2 top-1/2 aspect-square w-[118%] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,.32),rgba(34,211,238,.18)_42%,transparent_70%)] blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.3, duration: 1.3, ease: [0.2, 0.8, 0.2, 1] }}
          style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`, transformStyle: "preserve-3d" }}
          className="relative z-[2] aspect-square w-[min(380px,80vw)] transition-transform duration-200 ease-out"
        >
          {/* dashed counter-rotating ring */}
          <div className="absolute -inset-4 animate-[spin_22s_linear_infinite_reverse] rounded-full border border-dashed border-cyan/30" />
          {/* orbiting accent dot */}
          <div className="absolute -inset-4 animate-[spin_14s_linear_infinite] rounded-full">
            <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 rounded-full bg-mag shadow-[0_0_14px_#e879f9]" />
          </div>
          {/* rotating gradient-glow ring */}
          <div className="absolute -inset-[3px] animate-[spin_6s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,#22d3ee,#e879f9,#8b5cf6,#22d3ee)]" />
          {/* coin: hop wrapper + flipping coin with two faces */}
          <div className="absolute inset-[3px] rounded-full shadow-[0_30px_80px_-30px_rgba(0,0,0,.75)] [animation:hop_2.1s_cubic-bezier(.3,.7,.3,1)_both] [perspective:1000px]">
            <div
              className="relative h-full w-full rounded-full transition-transform duration-[2100ms] [transform-style:preserve-3d] [transition-timing-function:cubic-bezier(.2,.85,.25,1)]"
              style={{ transform: `rotateY(${flip}deg)` }}
            >
              {/* heads = photo */}
              <div className="absolute inset-0 overflow-hidden rounded-full bg-void [backface-visibility:hidden]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/portrait_frame.jpg"
                  alt={PROFILE.name}
                  className="h-full w-full animate-[kenburns_12s_ease-in-out_infinite_alternate] object-cover object-[50%_20%]"
                />
                <div className="pointer-events-none absolute inset-0 mix-blend-soft-light [background:linear-gradient(150deg,rgba(34,211,238,.35),transparent_45%,rgba(139,92,246,.4))]" />
                <div className="pointer-events-none absolute -inset-y-1/3 left-[-60%] w-2/5 -skew-x-12 animate-[sweep_5.5s_ease-in-out_infinite] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.22),transparent)]" />
              </div>
              {/* tails = SB monogram, white on black */}
              <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <span className="font-serif text-[120px] font-black tracking-wide text-white [text-shadow:0_0_40px_rgba(255,255,255,.35)]">
                  SB
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* RIGHT: name + description */}
      <div className="relative z-10 text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.9 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[.32em] text-slate-400"
        >
          <span className="h-[7px] w-[7px] animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
          Available for work · Kolkata
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40, letterSpacing: ".05em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "-.02em" }}
          transition={{ delay: 0.15, duration: 1.1, ease: [0.16, 0.9, 0.3, 1.05] }}
          className="mt-5 text-[clamp(42px,5.6vw,82px)] font-black leading-[.98]"
        >
          <span className="grad-text">{PROFILE.name}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9 }}
          className="mx-auto mt-5 max-w-[520px] text-[17px] leading-relaxed text-slate-400 md:mx-0 md:text-lg"
        >
          I&rsquo;m {"aeiou".includes(ROLES[ri][0].toLowerCase()) ? "an" : "a"}{" "}
          <motion.span
            key={ri}
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.38 }}
            className="inline-block border-b-2 border-cyan/40 font-serif font-bold italic text-cyan"
          >
            {ROLES[ri]}
          </motion.span>{" "}
          based out of Kolkata, India. I build{" "}
          <em className="font-medium not-italic text-slate-100">intelligent</em> systems —{" "}
          <strong className="font-bold text-slate-100">pricing engines, RAG &amp; AI agents</strong>{" "}
          — that turn data into decisions.
        </motion.p>
      </div>

      <style jsx global>{`
        @keyframes kenburns {
          0% { transform: scale(1.05) translate(0,0); }
          100% { transform: scale(1.18) translate(1%,-2%); }
        }
        @keyframes sweep {
          0%, 72% { left: -60%; }
          88%, 100% { left: 130%; }
        }
        @keyframes hop {
          0% { transform: translateY(0) scale(1); }
          28% { transform: translateY(-70px) scale(1.05); }
          100% { transform: translateY(0) scale(1); }
        }
      `}</style>
    </section>
  );
}
