"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINKS = [
  ["Home", "#top"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["AI Lab", "#ailab"],
  ["Experience", "#experience"],
  ["Blog", "#blog"],
  ["Contact", "#contact"],
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#top");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // scroll-spy: pick the last section whose top has passed 150px
      let best = "#top";
      for (const [, href] of LINKS) {
        const el = document.getElementById(href.slice(1));
        if (el && el.getBoundingClientRect().top <= 150) best = href;
      }
      setActive(best);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled
          ? "border-b border-white/10 bg-void/70 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href="#top" className="font-serif text-lg font-medium tracking-tight text-slate-100">
          Soumyajit Basak
        </a>

        {/* desktop links */}
        <div className="hidden items-center gap-6 lg:flex">
          {LINKS.map(([label, href]) => {
            const isActive = active === href;
            return (
              <a
                key={href}
                href={href}
                className={`group relative font-mono text-[11px] font-semibold uppercase tracking-[.18em] transition ${
                  isActive ? "text-cyan" : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {label}
                <span
                  className={`absolute -bottom-1.5 left-0 right-0 h-[2px] origin-center rounded bg-gradient-to-r from-cyan to-violet transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <div className="hidden items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/5 px-3.5 py-1.5 xl:flex">
            <span className="status-dot h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-[10px] tracking-[.14em] text-emerald-300">
              Available for AI Opportunities
            </span>
          </div>
          <a
            href="/resume.pdf"
            download="Soumyajit_Basak_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-full bg-slate-100 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[.14em] text-void transition hover:-translate-y-0.5 hover:bg-cyan"
          >
            Download CV ↓
          </a>
        </div>

        {/* mobile burger */}
        <button
          aria-label="Menu"
          onClick={() => setOpen(!open)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/10 lg:hidden"
        >
          <span className={`h-px w-4 bg-slate-300 transition ${open ? "translate-y-1 rotate-45" : ""}`} />
          <span className={`h-px w-4 bg-slate-300 transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-px w-4 bg-slate-300 transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-white/10 bg-void/95 px-5 py-4 backdrop-blur-xl lg:hidden"
        >
          <div className="grid grid-cols-2 gap-3">
            {LINKS.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-lg border border-white/[.06] px-4 py-2.5 font-mono text-xs uppercase tracking-[.15em] text-slate-300"
              >
                {label}
              </a>
            ))}
          </div>
          <a
            href="/resume.pdf"
            download="Soumyajit_Basak_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-3 block rounded-lg bg-slate-100 px-4 py-2.5 text-center font-mono text-xs font-bold uppercase tracking-[.15em] text-void"
          >
            ↓ Download CV
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
