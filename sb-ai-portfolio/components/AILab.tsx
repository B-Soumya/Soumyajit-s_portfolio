"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Section from "./Section";
import ArchitectureDiagram from "./ArchitectureDiagram";

const TABS = [
  { key: "rag" as const, label: "ReadDocAI · RAG Stack", desc: "Billion-scale, multi-tenant document RAG. Six defensive layers between a question and a hallucination — every answer grounded and cited, or an honest abstention." },
  { key: "pricing" as const, label: "AI Pricing Engine", desc: "Natural language in, optimal pricing out. LLM intent detection and constraint parsing feed a geospatial engine, simulators and a PuLP linear-programming solver." },
];

const LOG_LINES: Record<"rag" | "pricing", string[]> = {
  rag: [
    "$ ingest report_q3.pdf … chunked 214 segments",
    "$ embed bge-m3 … 214 vectors → milvus[tenant:acme]",
    "$ query \"What was EMEA revenue in Q3?\"",
    "$ hybrid retrieve … 34 candidates · RRF fused",
    "$ rerank cross-encoder … top 8 selected",
    "$ claude synthesize … grounded, 1 citation",
    "✓ answer: \"EMEA revenue in Q3 was $1.2M [1]\" · confidence 0.87",
  ],
  pricing: [
    "$ input \"maximize margin, keep top-SKU prices within ±4%\"",
    "$ intent: OPTIMIZE_MARGIN · horizon: monthly",
    "$ constraints parsed: 2 bounds · 14 SKUs",
    "$ geo-engine: branch percentiles via 2D-KS similarity",
    "$ simulate 1,200 price scenarios … done",
    "$ PuLP: LPP formulated · 42 vars · solved OPTIMAL",
    "✓ strategy: +6.3% projected margin · exported",
  ],
};

export default function AILab() {
  const [tab, setTab] = useState<"rag" | "pricing">("rag");
  const active = TABS.find((t) => t.key === tab)!;

  return (
    <Section id="ailab" num="04" kicker="Chapter 04 · Inside the machine" title="AI Lab">
      <div className="mb-6 flex flex-wrap gap-3">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-full px-5 py-2 font-mono text-xs tracking-wide transition ${
              tab === t.key
                ? "bg-gradient-to-r from-cyan to-violet font-bold text-void"
                : "border border-white/10 text-slate-400 hover:border-cyan/50 hover:text-cyan"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <motion.div key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }} className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="glass overflow-hidden p-4 md:p-6">
          <p className="mb-4 text-sm leading-relaxed text-slate-400">{active.desc}</p>
          <ArchitectureDiagram blueprint={tab} />
        </div>

        {/* live-style terminal */}
        <div className="glass flex flex-col overflow-hidden">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-[10px] tracking-[.2em] text-slate-500">
              {tab === "rag" ? "readdocai — session" : "pricing-engine — session"}
            </span>
          </div>
          <div className="flex-1 space-y-2.5 p-4 font-mono text-[11px] leading-relaxed">
            {LOG_LINES[tab].map((line, i) => (
              <motion.div
                key={`${tab}-${i}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.35 }}
                className={line.startsWith("✓") ? "text-emerald-400" : "text-slate-400"}
              >
                {line}
              </motion.div>
            ))}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 + LOG_LINES[tab].length * 0.35 }}
              className="caret text-cyan"
            />
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
