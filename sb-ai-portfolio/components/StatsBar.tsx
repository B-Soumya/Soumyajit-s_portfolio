"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { PROFILE } from "@/data/profile";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const decimals = value % 1 !== 0 ? 1 : 0;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - t0) / 1600, 1);
      setN(parseFloat((value * (1 - Math.pow(1 - p, 3))).toFixed(decimals)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="grad-text text-4xl font-bold md:text-5xl">
      {n}{suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <div className="relative z-10 mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-4 px-5 md:grid-cols-4">
      {PROFILE.stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.6 }}
          whileHover={{ y: -6 }}
          className="glass scanline p-6 text-center"
        >
          <CountUp value={s.value} suffix={s.suffix} />
          <div className="mt-2 font-mono text-[10px] uppercase tracking-[.18em] text-slate-500">
            {s.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
