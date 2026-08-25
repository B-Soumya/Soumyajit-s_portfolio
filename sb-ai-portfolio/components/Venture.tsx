"use client";

import { motion } from "framer-motion";
import Section from "./Section";

const URL = "https://www.databreaksai.co.in/home";

const PILLARS: { t: string; d: string; svg: JSX.Element }[] = [
  {
    t: "Industry Curriculum",
    d: "Tech & soft-skill tracks shaped around what employers actually hire for.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-4 9 4-9 4-9-4z" /><path d="M7 11.4V16c0 1.1 2.2 2 5 2s5-.9 5-2v-4.6" /><path d="M21 9v5" />
      </svg>
    ),
  },
  {
    t: "Flexible Online Learning",
    d: "Live and self-paced cohorts — learn from anywhere, on your own schedule.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /><path d="m11 8 3 2-3 2z" />
      </svg>
    ),
  },
  {
    t: "Hands-on Capstones",
    d: "Ship real, portfolio-grade projects — not throwaway toy notebooks.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 8l-4 4 4 4" /><path d="M15 8l4 4-4 4" /><path d="M13 6l-2 12" />
      </svg>
    ),
  },
  {
    t: "1:1 Mentorship",
    d: "Personalised guidance from working data-science practitioners.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8 8 0 0 1-11.5 7.2L4 20l1.3-5.5A8 8 0 1 1 21 11.5z" /><path d="M9 11h.01M12.5 11h.01M16 11h.01" />
      </svg>
    ),
  },
  {
    t: "Career Launch",
    d: "ATS-ready resumes, mock interviews and placement support to the finish line.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 15c-1.6 1.6-2 5-2 5s3.4-.4 5-2" /><path d="M9.5 12.5A11 11 0 0 1 18 3c1 4.5-1.2 8-4.5 10l-1 4-3.5-3.5z" /><circle cx="14.5" cy="8.5" r="1.3" />
      </svg>
    ),
  },
  {
    t: "Community",
    d: "A peer network and alumni circle that keeps momentum going long after.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="8" r="3" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0" /><path d="M16 5.5a3 3 0 0 1 0 5.5" /><path d="M20.5 19a5.5 5.5 0 0 0-3.5-5.1" />
      </svg>
    ),
  },
];

const BADGES = ["ISO 9001:2015 Certified", "MSME · UDYAM-WB-10-0064705", "Kolkata · India"];

export default function Venture() {
  return (
    <Section id="venture" num="06" kicker="Chapter 06 · Also building" title="The Venture">
      {/* ---------- centered intro (names the venture) ---------- */}
      <div className="mx-auto max-w-3xl text-center">
        <div className="font-mono text-[11px] uppercase tracking-[.34em] text-slate-500">— Also building —</div>
        <h3 className="mt-4 text-[clamp(30px,4.8vw,54px)] font-black leading-[1.04]">
          My own venture — <span className="grad-text-anim">DatabreaksAI</span>
        </h3>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-400 md:text-base">
          An ed-tech venture on a mission to make elite, industry-grade data-science
          education accessible to everyone — built on real projects, not theory.
        </p>
      </div>

      {/* ---------- venture card (icon only, no logo/avatar) ---------- */}
      <div className="group relative mx-auto mt-9 max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[rgba(17,20,32,.92)] to-[rgba(8,11,24,.92)] p-7 text-center md:p-10">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-40 -z-0 opacity-40 blur-3xl"
          style={{ background: "radial-gradient(40% 40% at 30% 30%, rgba(34,211,238,.5), transparent 60%), radial-gradient(40% 40% at 70% 60%, rgba(139,92,246,.5), transparent 60%), radial-gradient(35% 35% at 55% 80%, rgba(232,121,249,.4), transparent 60%)" }}
          animate={{ rotate: [0, 360], scale: [1, 1.08, 1] }}
          transition={{ rotate: { duration: 44, repeat: Infinity, ease: "linear" }, scale: { duration: 12, repeat: Infinity, ease: "easeInOut" } }}
        />
        <div className="grid-bg pointer-events-none absolute inset-0 -z-0 opacity-40" />

        <div className="relative z-10">
          {/* single rocket icon — no company logo/avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan to-violet text-void shadow-[0_16px_44px_-14px_rgba(34,211,238,.75)]"
          >
            <motion.span
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="block h-7 w-7"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
                <path d="M5 15c-1.7 1.7-2 5.5-2 5.5s3.8-.3 5.5-2" />
                <path d="M9.5 12.5A12 12 0 0 1 19 2.5c1 5-1.3 8.7-4.7 11l-1 4.3-4.3-4.3z" />
                <circle cx="14.7" cy="8.3" r="1.4" />
              </svg>
            </motion.span>
          </motion.div>

          <p className="mx-auto max-w-2xl text-justify [text-align-last:center] text-[15px] leading-relaxed text-slate-300 md:text-[16px]">
            Outside my full-time work, I founded and run{" "}
            <strong className="font-bold text-slate-100">DatabreaksAI</strong> — an{" "}
            <span className="text-cyan">ISO 9001:2015-certified</span> ed-tech company turning
            ambitious learners into production-ready data scientists. We pair an industry-grade
            curriculum with hands-on capstones, one-to-one mentorship and end-to-end career
            support — taking people from first principles to hire-ready, cohort by cohort.
          </p>

          <a
            href={URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group/cta mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-7 py-3.5 text-sm font-bold text-void shadow-[0_14px_44px_-12px_rgba(34,211,238,.7)] transition hover:scale-[1.03] active:scale-95"
          >
            Visit DatabreaksAI
            <span className="inline-block transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5">↗</span>
          </a>
        </div>
      </div>

      {/* ---------- what the venture delivers ---------- */}
      <div className="mx-auto mt-10 max-w-5xl">
        <div className="mb-4 text-center font-mono text-[11px] uppercase tracking-[.28em] text-slate-500">
          What we deliver
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.t}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.07, duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
              whileHover={{ y: -6 }}
              className="glass-soft group/p relative overflow-hidden rounded-2xl p-5 transition-colors hover:border-cyan/30"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[.04] text-cyan transition-transform duration-300 group-hover/p:scale-110 group-hover/p:-rotate-6">
                <span className="block h-6 w-6">{p.svg}</span>
              </div>
              <div className="text-[15px] font-bold text-slate-100">{p.t}</div>
              <div className="mt-1 text-[13px] leading-relaxed text-slate-400">{p.d}</div>
              <div className="pointer-events-none absolute -bottom-px left-5 right-5 h-px origin-left scale-x-0 bg-gradient-to-r from-cyan to-violet transition-transform duration-500 group-hover/p:scale-x-100" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ---------- credential badges ---------- */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {BADGES.map((b, i) => (
          <motion.span
            key={b}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.1, duration: 0.4 }}
            className="rounded-full border border-white/10 bg-white/[.03] px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[.14em] text-slate-400"
          >
            {b}
          </motion.span>
        ))}
      </div>
    </Section>
  );
}
