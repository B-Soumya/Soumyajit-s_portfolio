"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/profile";
import Section from "./Section";

function ImpactCard({ item, i }: { item: (typeof PROFILE.impact)[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  // once:false → the 0 → N cycle replays every time the card scrolls into view
  const inView = useInView(ref, { once: false, margin: "-40px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) {
      setN(0); // reset so the next entrance counts up from zero again
      return;
    }
    const decimals = item.value % 1 !== 0 ? 1 : 0;
    const t0 = performance.now() + i * 120;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(Math.max((now - t0) / 1500, 0), 1);
      setN(parseFloat((item.value * (1 - Math.pow(1 - p, 3))).toFixed(decimals)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, item.value, i]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.08, duration: 0.6 }}
      whileHover={{ y: -5 }}
      className="glass-soft scanline p-5"
    >
      <div className="grad-text text-3xl font-bold">{n}{item.suffix}</div>
      <div className="mt-1 text-sm font-semibold text-slate-200">{item.label}</div>
      <div className="mt-0.5 font-mono text-[10px] text-slate-500">{item.context}</div>
    </motion.div>
  );
}

// editorial accordion bands — white → off-white → tan → olive → black
const BANDS = [
  { bg: "#ffffff", fg: "#16150f", sub: "rgba(22,21,15,.6)", acc: "#8a6a4e" },
  { bg: "#ebebe9", fg: "#16150f", sub: "rgba(22,21,15,.6)", acc: "#6b6754" },
  { bg: "#e0cbbb", fg: "#16150f", sub: "rgba(22,21,15,.62)", acc: "#5d452f" },
  { bg: "#767263", fg: "#f4f2ea", sub: "rgba(244,242,234,.72)", acc: "#e0cbbb" },
  { bg: "#0d0d0b", fg: "#f4f2ea", sub: "rgba(244,242,234,.6)", acc: "#e0cbbb" },
];

function ClientShow() {
  const PAL = [
    { bg: "#ffffff", fg: "#16150f", acc: "#8a6a4e" },
    { bg: "#e0cbbb", fg: "#16150f", acc: "#5d452f" },
    { bg: "#767263", fg: "#f4f2ea", acc: "#e0cbbb" },
    { bg: "#0d0d0b", fg: "#f4f2ea", acc: "#e0cbbb" },
    { bg: "#ebebe9", fg: "#16150f", acc: "#6b6754" },
  ];
  const n = PROFILE.clients.length;
  const [cur, setCur] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setCur((c) => (c + 1) % n), 3600);
    return () => clearInterval(t);
  }, [n]);

  // deck slot for each card relative to the front card
  const slot = (i: number) => (i - cur + n) % n;
  const variants = [
    { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 5 },
    { x: 34, y: 14, scale: 0.94, rotate: 2.4, opacity: 0.85, zIndex: 4 },
    { x: 66, y: 26, scale: 0.88, rotate: 4.6, opacity: 0.55, zIndex: 3 },
  ];

  return (
    <div className="mt-12">
      <div className="mb-4 font-mono text-[11px] uppercase tracking-[.2em] text-slate-500">
        ▸ Clients served
      </div>
      <div className="relative flex h-[318px] items-center justify-center [perspective:1100px]">
        {PROFILE.clients.map((c, i) => {
          const s = slot(i);
          const pal = PAL[i % PAL.length];
          const leaving = s === n - 1; // just left the front
          const v = leaving
            ? { x: -560, y: 0, scale: 1, rotate: -10, opacity: 0, zIndex: 6 }
            : variants[Math.min(s, 2)] ?? { x: 90, y: 36, scale: 0.84, rotate: 6, opacity: 0, zIndex: 2 };
          return (
            <motion.div
              key={c.name}
              animate={v}
              transition={{ duration: 0.75, ease: [0.22, 0.9, 0.24, 1] }}
              style={{ background: pal.bg, color: pal.fg, zIndex: v.zIndex }}
              className="absolute w-[min(620px,82%)] rounded-[20px] border border-black/10 px-9 pb-7 pt-8 font-serif shadow-[0_24px_60px_-24px_rgba(0,0,0,.5)]"
            >
              <div className="mb-3 flex items-baseline justify-between">
                <span className="font-mono text-[10.5px] uppercase tracking-[.3em]" style={{ color: pal.acc }}>
                  {c.sector}
                </span>
                <span className="font-mono text-[11px] tracking-[.18em] opacity-55">
                  {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                </span>
              </div>
              {s === 0 ? (
                <>
                  <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.12, duration: 0.7, ease: [0.18, 0.9, 0.28, 1.12] }}
                    className="text-4xl font-bold leading-none md:text-5xl"
                  >
                    {c.name}
                  </motion.div>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.35, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                    className="my-3 h-[2.5px] w-14 origin-left"
                    style={{ background: pal.acc }}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 0.75, y: 0 }}
                    transition={{ delay: 0.45, duration: 0.7 }}
                    className="text-sm italic leading-relaxed"
                  >
                    {c.note}
                  </motion.div>
                </>
              ) : (
                <>
                  <div className="text-4xl font-bold leading-none md:text-5xl">{c.name}</div>
                  <div className="my-3 h-[2.5px] w-14" style={{ background: pal.acc }} />
                  <div className="text-sm italic leading-relaxed opacity-75">{c.note}</div>
                </>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function Timeline() {
  const [open, setOpen] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  // Bands open from SCROLLING, not clicks: whichever band header is nearest
  // the centre of the viewport slides open; the others close.
  useEffect(() => {
    const onScroll = () => {
      const list = listRef.current;
      if (!list) return;
      const lr = list.getBoundingClientRect();
      if (lr.bottom < 0 || lr.top > window.innerHeight) return;
      const centerY = Math.min(Math.max(window.innerHeight / 2, lr.top + 40), lr.bottom - 40);
      const heads = list.querySelectorAll("[data-band-head]");
      let best = 0, bestD = Infinity;
      heads.forEach((h, i) => {
        const r = h.getBoundingClientRect();
        const d = Math.abs((r.top + r.bottom) / 2 - centerY);
        if (d < bestD) { bestD = d; best = i; }
      });
      setOpen(best);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Section id="experience" num="05" kicker="Chapter 05 · The journey so far" title="Experience">
      <div className="mb-4 font-mono text-[11px] uppercase tracking-[.2em] text-slate-500">
        ▸ Keep scrolling — each role opens as it reaches you
      </div>
      <div ref={listRef} className="overflow-hidden rounded-2xl shadow-[0_18px_60px_-30px_rgba(0,0,0,.6)]">
        {PROFILE.experience.map((job, i) => {
          const band = BANDS[i % 5];
          const isOpen = open === i;
          const teaser = job.points[0].length > 110
            ? job.points[0].slice(0, 107).split(" ").slice(0, -1).join(" ") + "…"
            : job.points[0];
          return (
            <div key={job.company + job.period} style={{ background: band.bg, color: band.fg }}>
              <div
                data-band-head
                aria-expanded={isOpen}
                className="grid w-full items-center gap-6 px-7 py-7 text-left md:grid-cols-[minmax(200px,1fr)_2.2fr_34px] md:px-9"
              >
                <div className="hidden md:block">
                  <div className="mb-1.5 font-mono text-[11px] uppercase tracking-[.14em]" style={{ color: band.sub }}>
                    {job.period} · {job.location}
                  </div>
                  <div className="text-[12.5px] leading-relaxed" style={{ color: band.sub }}>
                    “{teaser}
                  </div>
                </div>
                <h3 className="font-serif text-xl font-semibold leading-snug md:text-[29px]">
                  <span className="opacity-80">“</span>{job.role}{" "}
                  <span className="italic" style={{ color: band.acc }}>@ {job.company}</span>
                </h3>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.4 }}
                  className="justify-self-center text-sm"
                  style={{ color: band.sub }}
                >
                  ▾
                </motion.span>
              </div>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.25, 0.8, 0.25, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-7 pb-8 md:px-9">
                      <ul className="max-w-3xl list-disc space-y-2 pl-5 text-[14.5px] leading-relaxed opacity-90">
                        {job.points.map((p) => <li key={p.slice(0, 32)}>{p}</li>)}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {job.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full px-3 py-1 font-mono text-[10.5px]"
                            style={{ border: `1.4px solid ${band.sub}`, color: band.fg }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <ClientShow />

      {/* impact dashboard */}
      <div className="mt-14">
        <div className="mb-5 font-mono text-xs font-bold uppercase tracking-[.28em] text-mag">
          ▸ Outcomes, quantified
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {PROFILE.impact.map((item, i) => (
            <ImpactCard key={item.label} item={item} i={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
