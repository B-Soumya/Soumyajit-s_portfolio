"use client";

import { motion } from "framer-motion";

type Props = {
  id: string;
  num: string;
  kicker: string;
  title: string;
  children: React.ReactNode;
};

/** Section shell: anchor, chapter header, scroll-reveal for content. */
export default function Section({ id, num, kicker, title, children }: Props) {
  const ghost = title.split(" ")[0].toUpperCase();
  const cleanKicker = kicker.replace(/Chapter \d+ · /, "");
  return (
    <section id={id} className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, x: -36 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative mb-10 flex items-center gap-5"
      >
        <span aria-hidden className="ghost-word pointer-events-none absolute -top-12 left-0 -z-10 select-none whitespace-nowrap text-[clamp(64px,9vw,118px)] font-black leading-none opacity-[.14] md:-top-14">
          {ghost}
        </span>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[.3em] text-slate-500">
            {cleanKicker}
          </div>
          <h2 className="text-3xl font-bold md:text-4xl">
            <span className="grad-text">{title}</span>
          </h2>
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-cyan/50 to-transparent" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </section>
  );
}
