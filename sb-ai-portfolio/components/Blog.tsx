"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import Section from "./Section";

export default function Blog() {
  return (
    <Section id="blog" num="06" kicker="Chapter 06 · Notes from the lab" title="Writing & Thinking">
      <div className="grid gap-6 md:grid-cols-3">
        {PROFILE.blog.map((post, i) => (
          <motion.article
            key={post.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.65 }}
            whileHover={{ y: -8 }}
            className="glass scanline group flex flex-col p-6"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="rounded-full bg-gradient-to-r from-cyan/20 to-violet/20 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[.15em] text-cyan">
                {post.tag}
              </span>
              <span className="font-mono text-[10px] text-slate-600">{post.date}</span>
            </div>
            <h3 className="text-[17px] font-bold leading-snug text-slate-100 transition group-hover:text-cyan">
              {post.title}
            </h3>
            <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate-400">{post.excerpt}</p>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 font-mono text-[11px] font-bold tracking-[.12em] text-mag transition group-hover:translate-x-1"
            >
              READ ON LINKEDIN →
            </a>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
