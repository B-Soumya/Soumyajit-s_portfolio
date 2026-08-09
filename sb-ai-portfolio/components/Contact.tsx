"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import Section from "./Section";
import MagneticButton from "./MagneticButton";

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
      <div
        aria-hidden
        className="overflow-hidden py-4"
        style={{
          maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="marquee-track inline-block whitespace-nowrap" style={{ animationDuration: "26s", animationDirection: "reverse" }}>
          {[0, 1].map((k) => (
            <span key={k}>
              {["LET'S TALK", "LET'S BUILD", "LET'S OPTIMIZE"].map((w) => (
                <span key={w} className="mx-6 inline-flex items-center gap-6">
                  <span className="cta-word text-[clamp(52px,8vw,104px)] font-black leading-none">{w}</span>
                  <span className="text-4xl text-[#b0906f]">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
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
          Got a Vision? Let&apos;s Bring It to Life!
        </h3>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
          I&apos;m always excited to collaborate on new and innovative projects.
          Whether you&apos;re starting from scratch or refining an existing idea.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-8">
          <a
            href="https://wa.me/917003178047?text=Hi%20Soumyajit%2C%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20chat.%20I%E2%80%99d%20be%20glad%20to%20connect%20and%20discuss%20potential%20opportunities%20or%20areas%20of%20mutual%20interest.%0APlease%20let%20me%20know%20a%20convenient%20time%20for%20us%20to%20connect."
            target="_blank" rel="noopener noreferrer"
            className="group border-b-2 border-slate-100 pb-1 text-[15px] font-bold text-slate-100 transition hover:border-[#e0cbbb] hover:text-[#e0cbbb]"
          >
            Chat on WhatsApp <span className="inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
          </a>
          <a
            href="https://wa.me/917003178047?text=Hi%20Soumyajit%2C%20please%20call%20me%20back%20%E2%80%94%20I%27d%20like%20to%20discuss%20a%20project."
            target="_blank" rel="noopener noreferrer"
            className="group border-b-2 border-slate-100 pb-1 text-[15px] font-bold text-slate-100 transition hover:border-[#e0cbbb] hover:text-[#e0cbbb]"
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
          <div className="mt-7 space-y-3 font-mono text-sm">
            {[
              ["✉", PROFILE.email, `mailto:${PROFILE.email}`],
              ["in", "linkedin.com/in/soumyajit-basak996", PROFILE.linkedin],
              ["⌥", "github.com/B-Soumya", PROFILE.github],
              ["🌐", "sites.google.com/view/basakstat", PROFILE.website],
              ["🎓", "databreaksai.co.in", PROFILE.company],
            ].map(([icon, label, href]) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                whileHover={{ x: 8 }}
                className="flex items-center gap-3 text-slate-400 transition hover:text-cyan"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[.04] text-xs">
                  {icon}
                </span>
                {label}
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
