"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * AI-OS boot: black screen → glowing node → nodes connect →
 * INITIALIZING AI SYSTEM… → SYSTEM ONLINE → name reveal → enter.
 * Shows once per session; always skippable.
 */
export default function BootSequence({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState(0); // 0 nodes · 1 init · 2 online · 3 name · 4 exit
  const [visible, setVisible] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    try { sessionStorage.setItem("booted", "1"); } catch {}
    setVisible(false);
    setTimeout(onDone, 650);
  };

  // Skip instantly if already booted this session
  useEffect(() => {
    try {
      if (sessionStorage.getItem("booted")) { doneRef.current = true; setVisible(false); onDone(); }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // phase timeline
  useEffect(() => {
    if (!visible) return;
    const ts = [
      setTimeout(() => setPhase(1), 1500),
      setTimeout(() => setPhase(2), 2900),
      setTimeout(() => setPhase(3), 3800),
      setTimeout(() => setPhase(4), 5400),
      setTimeout(finish, 5900),
    ];
    return () => ts.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  // neural nodes canvas
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv || !visible) return;
    const ctx = cv.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const W = window.innerWidth, H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.scale(dpr, dpr);

    type Node = { x: number; y: number; born: number };
    const nodes: Node[] = [{ x: W / 2, y: H / 2, born: 0 }];
    const start = performance.now();
    let raf = 0;

    function frame(now: number) {
      const t = (now - start) / 1000;
      // spawn nodes outward over the first ~2.6s
      if (t > 0.5 && nodes.length < 42 && Math.random() < 0.35) {
        const src = nodes[Math.floor(Math.random() * nodes.length)];
        const ang = Math.random() * Math.PI * 2;
        const d = 60 + Math.random() * 130;
        nodes.push({
          x: Math.min(Math.max(src.x + Math.cos(ang) * d, 40), W - 40),
          y: Math.min(Math.max(src.y + Math.sin(ang) * d, 40), H - 40),
          born: t,
        });
      }
      ctx.clearRect(0, 0, W, H);
      // links
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 190) {
            const alpha = (1 - dist / 190) * 0.5 * Math.min(1, t - Math.max(a.born, b.born));
            if (alpha > 0) {
              ctx.strokeStyle = `rgba(34,211,238,${alpha})`;
              ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            }
          }
        }
      }
      // nodes
      nodes.forEach((n, i) => {
        const age = Math.min(1, (t - n.born) * 2);
        const pulse = 1 + Math.sin(t * 3 + i) * 0.25;
        const r = (i === 0 ? 5 : 2.6) * age * pulse;
        const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 4);
        grd.addColorStop(0, "rgba(34,211,238,.9)");
        grd.addColorStop(1, "rgba(34,211,238,0)");
        ctx.fillStyle = grd;
        ctx.beginPath(); ctx.arc(n.x, n.y, r * 4, 0, 7); ctx.fill();
        ctx.fillStyle = "#e0faff";
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 7); ctx.fill();
      });
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
          role="status"
          aria-label="Loading portfolio"
        >
          <canvas ref={canvasRef} className="absolute inset-0 opacity-70" />
          <div className="relative z-10 flex flex-col items-center gap-5 px-6 text-center">
            {phase >= 1 && phase < 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="font-mono text-sm tracking-[.4em] text-cyan">
                INITIALIZING AI SYSTEM<span className="caret" />
              </motion.div>
            )}
            {phase === 2 && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="font-mono text-sm tracking-[.4em] text-emerald-400">
                ● SYSTEM ONLINE
              </motion.div>
            )}
            {phase >= 3 && (
              <>
                <motion.h1
                  initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.8 }}
                  className="text-4xl font-bold tracking-tight md:text-6xl"
                >
                  <span className="grad-text-anim">SOUMYAJIT BASAK</span>
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                  className="font-mono text-xs tracking-[.35em] text-slate-400 md:text-sm"
                >
                  DATA SCIENTIST × GENERATIVE AI ENGINEER
                </motion.div>
              </>
            )}
          </div>
          <button
            onClick={finish}
            className="absolute bottom-8 right-8 z-20 rounded-full border border-white/15 px-5 py-2 font-mono text-xs tracking-[.2em] text-slate-400 transition hover:border-cyan/60 hover:text-cyan"
          >
            SKIP INTRO →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
