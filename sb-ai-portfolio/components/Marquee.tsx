"use client";

const ITEMS = [
  "Data Science", "Generative AI", "LLMs", "RAG", "AI Agents",
  "MLOps", "Cloud", "Production AI", "Still optimizing",
];

export default function Marquee({ reverse = false }: { reverse?: boolean }) {
  const strip = (
    <>
      {ITEMS.map((it) => (
        <span key={it} className="mx-5 inline-flex items-center gap-5">
          <span className="font-mono text-sm font-bold uppercase tracking-[.3em] text-slate-300">
            {it}
          </span>
          <span className="text-mag">✳</span>
        </span>
      ))}
    </>
  );
  return (
    <div
      className="relative overflow-hidden border-y border-white/[.07] py-4"
      style={{
        maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
      }}
      aria-hidden
    >
      <div
        className="marquee-track inline-block whitespace-nowrap"
        style={reverse ? { animationDirection: "reverse", animationDuration: "38s" } : undefined}
      >
        {strip}{strip}
      </div>
    </div>
  );
}
