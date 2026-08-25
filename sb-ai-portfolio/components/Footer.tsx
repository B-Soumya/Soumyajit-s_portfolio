"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

const WA = "https://wa.me/917003178047";

const SOCIALS: { label: string; href: string; svg: JSX.Element }[] = [
  {
    label: "Email", href: `mailto:${PROFILE.email}`,
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
        <rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7.5 8.5 6 8.5-6" />
      </svg>
    ),
  },
  {
    label: "WhatsApp", href: WA,
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
        <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11 11 0 0 0 3.4.55 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .55 3.4 1 1 0 0 1-.24 1z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn", href: PROFILE.linkedin,
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
      </svg>
    ),
  },
  {
    label: "GitHub", href: PROFILE.github,
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]">
        <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.05-1.61-4.05-1.61-.54-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.13-.31-.54-1.53.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.18.77.84 1.23 1.91 1.23 3.23 0 4.63-2.8 5.65-5.48 5.95.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.21.7.82.58C20.57 22.29 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z" />
      </svg>
    ),
  },
  {
    label: "Website", href: PROFILE.website,
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
        <circle cx="12" cy="12" r="9.5" /><path d="M2.5 12h19" /><path d="M12 2.5c2.6 2.7 2.6 16.3 0 19M12 2.5c-2.6 2.7-2.6 16.3 0 19" />
      </svg>
    ),
  },
];

const COL1: [string, string][] = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["AI Lab", "#ailab"],
  ["Experience", "#experience"],
];
const COL2: [string, string][] = [
  ["Venture", "#venture"],
  ["Blog", "#blog"],
  ["Contact", "#contact"],
  ["Sitemap", "/sitemap.xml"],
];

function LinkCol({ items }: { items: [string, string][] }) {
  return (
    <ul className="space-y-3">
      {items.map(([label, href]) => (
        <li key={label}>
          <a
            href={href}
            {...(href.startsWith("/") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-cyan"
          >
            {label}
            <span className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100">→</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-void/70">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-[1.4fr_1fr] md:py-16">
        {/* left — identity */}
        <div>
          <a href="#top" className="inline-flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan to-violet font-black text-void">
              SB
            </span>
            <span className="font-serif text-xl">
              <span className="text-slate-100">Soumyajit </span>
              <span className="bg-gradient-to-r from-cyan to-violet bg-clip-text text-transparent">Basak</span>
            </span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-500">
            Data Scientist &amp; Generative-AI Engineer · RAG &amp; AI-agent systems · Founder, DatabreaksAI · Kolkata, India
          </p>

          {/* social circles */}
          <div className="mt-6 flex flex-wrap items-center gap-6">
            {SOCIALS.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                whileHover={{ scale: 1.3, y: -3, rotate: -6 }}
                whileTap={{ scale: 0.9 }}
                className="text-slate-400 transition-colors duration-300 hover:text-cyan hover:[filter:drop-shadow(0_6px_14px_rgba(34,211,238,.65))]"
              >
                <motion.span
                  className="block"
                  animate={{ y: [0, -3.5, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.35 }}
                >
                  {s.svg}
                </motion.span>
              </motion.a>
            ))}
          </div>

          <a
            href="/resume.pdf"
            download="Soumyajit_Basak_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-cyan transition hover:text-violet"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16" />
            </svg>
            Download CV
          </a>
        </div>

        {/* right — sitemap */}
        <nav aria-label="Footer" className="md:justify-self-end">
          <div className="mb-5 font-mono text-[11px] uppercase tracking-[.3em] text-slate-500">Site</div>
          <div className="grid grid-cols-2 gap-x-14 gap-y-0">
            <LinkCol items={COL1} />
            <LinkCol items={COL2} />
          </div>
        </nav>
      </div>

      {/* baseline */}
      <div className="border-t border-white/[.06]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-center text-[12px] text-slate-600 sm:flex-row sm:text-left">
          <span>© 2026 Soumyajit Basak. All rights reserved.</span>
          <span className="font-mono tracking-wide">Built with Next.js · React Three Fiber</span>
        </div>
      </div>
    </footer>
  );
}
