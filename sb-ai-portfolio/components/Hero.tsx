"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

/**
 * Editorial split hero — portrait left; "Hello," + big serif statement right.
 * Drop a photo at public/portrait.jpg to replace the monogram block.
 */
export default function Hero() {
  // monogram by default; show the photo only once we know it exists
  const [imgOk, setImgOk] = useState(false);
  useEffect(() => {
    const probe = new Image();
    probe.onload = () => setImgOk(true);
    probe.src = "/portrait.jpg";
  }, []);
  const initials = PROFILE.name.split(" ").map((w) => w[0]).slice(0, 2).join("");

  // roles rotate continuously inside the statement
  const ROLES = ["Data Scientist", "Data Engineer", "AI Developer",
                 "RAG Architect", "Prompt Engineer", "GenAI Engineer",
                 "Pricing Specialist", "Business Analyst", "Data Analyst"];
  const [ri, setRi] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setRi((r) => (r + 1) % ROLES.length), 2600);
    return () => clearInterval(t);
  }, [ROLES.length]);

  return (
    <section id="top" className="px-4 pt-20 md:px-6 md:pt-24">
      <div className="mx-auto grid max-w-6xl items-start gap-10 rounded-2xl bg-[#e3e1da] p-8 font-serif text-[#16150f] shadow-[0_24px_80px_-40px_rgba(0,0,0,.8)] md:grid-cols-[.92fr_1.15fr] md:gap-14 md:p-14">
        {/* portrait */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          className="aspect-square overflow-hidden bg-[#0a0a0c] md:aspect-[4/5]"
        >
          {imgOk ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/portrait.jpg"
              alt={PROFILE.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-5 bg-gradient-to-br from-[#17161a] to-[#060608]">
              <span className="text-[110px] leading-none text-[#e8e4d8] [text-shadow:0_0_60px_rgba(232,228,216,.25)]">
                {initials}
              </span>
              <span className="px-6 text-center font-sans text-[10.5px] uppercase leading-relaxed tracking-[.12em] text-[#6f6d66]">
                place portrait.jpg in /public
                <br />
                to show your photo here
              </span>
            </div>
          )}
        </motion.div>

        {/* statement */}
        <div className="pt-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            className="mb-8 flex items-center gap-6 text-[21px]"
          >
            Hello,
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.45, duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
              className="h-[1.5px] flex-1 origin-left bg-[#16150f]"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
            className="max-w-2xl text-[30px] font-normal leading-[1.38] md:text-[44px]"
          >
            I&rsquo;m {ROLES[ri].startsWith("AI") ? "an" : "a"}{" "}
            <span className="relative inline-block border-b-2 border-[#16150f]/25 align-baseline">
              <AnimatePresence mode="wait">
                <motion.em
                  key={ri}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.38 }}
                  className="inline-block italic"
                >
                  {ROLES[ri]}
                </motion.em>
              </AnimatePresence>
            </span>{" "}
            based out of <strong className="font-bold">Kolkata, India</strong>. I build{" "}
            <em className="italic">intelligent</em> systems —{" "}
            <strong className="font-bold">pricing engines, RAG &amp; AI agents</strong>{" "}
            — that turn data into decisions.
          </motion.h1>

          <motion.a
            href="#about"
            aria-label="Scroll to about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-11 inline-block text-[40px] leading-none"
          >
            <motion.span
              animate={{ y: [0, 10, 0] }}
              transition={{ delay: 1.6, duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block"
            >
              ⇩
            </motion.span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
