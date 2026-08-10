"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import Section from "./Section";
import MagneticButton from "./MagneticButton";

const CTA_WORDS = ["TALK", "BUILD", "OPTIMIZE"];

/** Animated social icon buttons — real SVG glyphs, idle float, hover lift + brand glow. */
const SOCIALS: { key: string; label: string; brand: string; href: string; svg: JSX.Element }[] = [
  {
    key: "email", label: "Email", brand: "#22d3ee", href: `mailto:${PROFILE.email}`,
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        <rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7.5 8.5 6 8.5-6" />
      </svg>
    ),
  },
  {
    key: "linkedin", label: "LinkedIn", brand: "#38bdf8", href: PROFILE.linkedin,
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
      </svg>
    ),
  },
  {
    key: "github", label: "GitHub", brand: "#a78bfa", href: PROFILE.github,
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
        <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.05-1.61-4.05-1.61-.54-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.13-.31-.54-1.53.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.18.77.84 1.23 1.91 1.23 3.23 0 4.63-2.8 5.65-5.48 5.95.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.21.7.82.58C20.57 22.29 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z" />
      </svg>
    ),
  },
  {
    key: "website", label: "Website", brand: "#34d399", href: PROFILE.website,
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        <circle cx="12" cy="12" r="9.5" /><path d="M2.5 12h19" /><path d="M12 2.5c2.6 2.7 2.6 16.3 0 19M12 2.5c-2.6 2.7-2.6 16.3 0 19" />
      </svg>
    ),
  },
  {
    key: "databreaks", label: "DatabreaksAI", brand: "#e879f9", href: PROFILE.company,
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        <ellipse cx="9.5" cy="5" rx="6" ry="2.5" /><path d="M3.5 5v6c0 1.38 2.69 2.5 6 2.5" /><path d="M3.5 8c0 1.38 2.69 2.5 6 2.5" /><path d="M15.5 5v4.2" /><path d="M18.4 12.2l.85 2.35 2.35.85-2.35.85-.85 2.35-.85-2.35-2.35-.85 2.35-.85z" />
      </svg>
    ),
  },
];

/** Expressive typography: each word rises through a mask with a slight rotate. */
function WordReveal({
  text, className, base = 0, per = 0.04, heading = false,
}: { text: string; className?: string; base?: number; per?: number; heading?: boolean }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "115%", opacity: 0, rotate: heading ? 5 : 3 }}
            whileInView={{ y: 0, opacity: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: base + i * per, duration: heading ? 0.7 : 0.55, ease: [0.2, 0.9, 0.3, 1.1] }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function CtaSwap() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % CTA_WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <div aria-hidden className="flex items-center justify-center gap-6 py-6 text-[clamp(56px,9vw,120px)] font-black leading-none">
      <span className="cta-word">LET&apos;S</span>
      <span className="relative inline-block h-[1.04em] min-w-[8.6ch] overflow-hidden align-middle">
        <AnimatePresence mode="wait">
          <motion.span
            key={i}
            initial={{ y: "72%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-72%", opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute left-0 top-0 leading-[1.04] text-[#e0cbbb]"
          >
            {CTA_WORDS[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const mailto = () => {
    const subject = encodeURIComponent(`Portfolio contact — ${form.name || "hello"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const input =
    "w-full rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 outline-none transition focus:border-cyan/60 focus:shadow-[0_0_0_3px_rgba(34,211,238,.12)]";

  return (
    <>
      <CtaSwap />

    {/* Got a Vision — WhatsApp CTA */}
    <div className="mx-auto max-w-6xl px-5">
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="glass-soft mt-8 rounded-2xl px-5 py-16 text-center md:py-20"
      >
        <h3 className="text-3xl font-extrabold tracking-tight text-slate-100 md:text-5xl">
          <WordReveal text="Got a Vision? Let's Bring It to Life!" heading per={0.06} />
        </h3>
        <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-400 md:text-base">
          <WordReveal
            base={0.5}
            per={0.022}
            text="I'm always excited to collaborate on bold ideas, innovative products, and meaningful AI solutions."
          />
          <br className="hidden md:block" />
          <WordReveal
            base={0.9}
            per={0.018}
            text="Whether you're starting from scratch, refining an existing concept, or looking to turn an idea into a production-ready solution — let's build something remarkable together."
          />
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-8">
          <a
            href="https://wa.me/917003178047?text=Hi%20Soumyajit%2C%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20chat.%20I%E2%80%99d%20be%20glad%20to%20connect%20and%20discuss%20potential%20opportunities%20or%20areas%20of%20mutual%20interest.%0APlease%20let%20me%20know%20a%20convenient%20time%20for%20us%20to%20connect."
            target="_blank" rel="noopener noreferrer"
            className="group no-underline border-b-2 border-slate-100 pb-1 text-[15px] font-bold text-slate-100 transition hover:border-[#e0cbbb] hover:text-[#e0cbbb]"
          >
            Chat on WhatsApp <span className="inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
          </a>
          <a
            href="https://wa.me/917003178047?text=Hi%20Soumyajit%2C%20please%20call%20me%20back%20%E2%80%94%20I%27d%20like%20to%20discuss%20a%20project."
            target="_blank" rel="noopener noreferrer"
            className="group no-underline border-b-2 border-slate-100 pb-1 text-[15px] font-bold text-slate-100 transition hover:border-[#e0cbbb] hover:text-[#e0cbbb]"
          >
            Request a Callback <span className="inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
          </a>
        </div>
      </motion.div>
    </div>

    <Section id="contact" num="07" kicker="Chapter 07 · Open channel" title="Initiate Contact">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="text-3xl font-bold leading-tight md:text-4xl">
            <span className="grad-text-anim">Let&apos;s build something intelligent.</span>
          </h3>
          <p className="mt-4 max-w-md leading-relaxed text-slate-400">
            Data Scientist at Aria Intelligent Solutions and founder of DatabreaksAI —
            open to conversations about pricing optimization, GenAI, RAG systems and
            production data science.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            {SOCIALS.map((s, i) => (
              <motion.a
                key={s.key}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                style={{ ["--b" as string]: s.brand } as React.CSSProperties}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                whileHover={{ y: -8, scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                className="group relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[.04] text-slate-300 transition-[color,border-color,box-shadow] duration-300 hover:border-[color:var(--b)] hover:text-[color:var(--b)] hover:shadow-[0_16px_40px_-14px_var(--b)]"
              >
                <motion.span
                  className="block h-6 w-6"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.35 }}
                >
                  <span className="block h-full w-full transition-transform duration-300 group-hover:-rotate-[8deg] group-hover:scale-110">
                    {s.svg}
                  </span>
                </motion.span>
                <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-white/90 px-2 py-1 text-[10px] font-bold text-void opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                  {s.label}
                </span>
              </motion.a>
            ))}
          </div>
        </div>

        <form
          className="glass space-y-4 p-6 md:p-8"
          onSubmit={(e) => { e.preventDefault(); mailto(); }}
        >
          <div className="font-mono text-[10px] uppercase tracking-[.3em] text-slate-500">
            // transmission form
          </div>
          <input
            className={input} placeholder="Your name" value={form.name} required
            onChange={(e) => setForm({ ...form, name: e.target.value })} aria-label="Your name"
          />
          <input
            className={input} type="email" placeholder="Your email" value={form.email} required
            onChange={(e) => setForm({ ...form, email: e.target.value })} aria-label="Your email"
          />
          <textarea
            className={`${input} min-h-32 resize-none`} placeholder="Your message…" value={form.message} required
            onChange={(e) => setForm({ ...form, message: e.target.value })} aria-label="Your message"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-cyan to-violet py-3.5 font-bold text-void shadow-[0_10px_36px_-12px_rgba(34,211,238,.7)] transition hover:scale-[1.02] active:scale-[.98]"
          >
            TRANSMIT MESSAGE ⟶
          </button>
          <p className="text-center font-mono text-[10px] text-slate-600">
            Opens your mail client — no data leaves this page.
          </p>
        </form>
      </div>

      <div className="mt-16 flex flex-col items-center gap-4">
        <MagneticButton href={`mailto:${PROFILE.email}`}>Start a Conversation ✦</MagneticButton>
        <p className="font-mono text-[11px] text-slate-600">
          © 2026 {PROFILE.name} · Built with Next.js + React Three Fiber
        </p>
      </div>
    </Section>
    </>
  );
}
