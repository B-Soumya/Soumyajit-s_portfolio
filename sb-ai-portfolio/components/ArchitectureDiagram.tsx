"use client";

/**
 * Animated SVG architecture diagram — packets flow along the pipeline.
 * Two blueprints: the ReadDocAI RAG stack and the AI pricing engine.
 */
type Node = { id: string; x: number; y: number; label: string; sub?: string; color: string };
type Edge = [string, string];

const BLUEPRINTS: Record<string, { nodes: Node[]; edges: Edge[] }> = {
  rag: {
    nodes: [
      { id: "docs", x: 60, y: 150, label: "Documents", sub: "PDF · DOCX · XLSX", color: "#22d3ee" },
      { id: "chunk", x: 210, y: 60, label: "Chunker", sub: "structure-aware", color: "#3b82f6" },
      { id: "embed", x: 210, y: 240, label: "Embeddings", sub: "bge-m3 · Ollama", color: "#3b82f6" },
      { id: "milvus", x: 375, y: 150, label: "Milvus", sub: "DISKANN · tenants", color: "#8b5cf6" },
      { id: "hybrid", x: 540, y: 60, label: "Hybrid Retrieval", sub: "dense + lexical · RRF", color: "#8b5cf6" },
      { id: "rerank", x: 540, y: 240, label: "Reranker", sub: "cross-encoder", color: "#e879f9" },
      { id: "claude", x: 705, y: 150, label: "Claude", sub: "grounded synthesis", color: "#e879f9" },
      { id: "verify", x: 850, y: 150, label: "Verifier", sub: "cite or abstain", color: "#34d399" },
    ],
    edges: [
      ["docs", "chunk"], ["docs", "embed"], ["chunk", "milvus"], ["embed", "milvus"],
      ["milvus", "hybrid"], ["milvus", "rerank"], ["hybrid", "claude"], ["rerank", "claude"],
      ["claude", "verify"],
    ],
  },
  pricing: {
    nodes: [
      { id: "nl", x: 60, y: 150, label: "Natural Language", sub: "objectives · bounds", color: "#22d3ee" },
      { id: "intent", x: 220, y: 60, label: "Intent Detector", sub: "LLM parsing", color: "#3b82f6" },
      { id: "cons", x: 220, y: 240, label: "Constraint Parser", sub: "bounds · rules", color: "#3b82f6" },
      { id: "geo", x: 395, y: 150, label: "Geo Engine", sub: "2D-KS · BigQuery", color: "#8b5cf6" },
      { id: "sim", x: 560, y: 60, label: "Simulator", sub: "price scenarios", color: "#8b5cf6" },
      { id: "lpp", x: 560, y: 240, label: "LPP Solver", sub: "PuLP", color: "#e879f9" },
      { id: "strategy", x: 730, y: 150, label: "Strategy", sub: "optimal pricing", color: "#34d399" },
    ],
    edges: [
      ["nl", "intent"], ["nl", "cons"], ["intent", "geo"], ["cons", "geo"],
      ["geo", "sim"], ["geo", "lpp"], ["sim", "strategy"], ["lpp", "strategy"],
    ],
  },
};

export default function ArchitectureDiagram({ blueprint }: { blueprint: "rag" | "pricing" }) {
  const { nodes, edges } = BLUEPRINTS[blueprint];
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <svg viewBox="0 0 920 300" className="w-full" role="img"
      aria-label={blueprint === "rag" ? "ReadDocAI RAG architecture" : "AI pricing engine architecture"}>
      <defs>
        <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {edges.map(([a, b], i) => {
        const na = byId[a], nb = byId[b];
        const path = `M ${na.x + 46} ${na.y} C ${(na.x + nb.x) / 2 + 30} ${na.y}, ${(na.x + nb.x) / 2 - 30} ${nb.y}, ${nb.x - 46} ${nb.y}`;
        return (
          <g key={i}>
            <path d={path} fill="none" stroke="rgba(59,130,246,.25)" strokeWidth="1.4"
              strokeDasharray="5 6">
              <animate attributeName="stroke-dashoffset" from="22" to="0" dur="1.6s" repeatCount="indefinite" />
            </path>
            {/* travelling packet */}
            <circle r="3.2" fill={nb.color} filter="url(#glow)">
              <animateMotion dur={`${2.2 + (i % 4) * 0.5}s`} begin={`${i * 0.35}s`} repeatCount="indefinite" path={path} />
            </circle>
          </g>
        );
      })}

      {nodes.map((n) => (
        <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
          <rect x="-46" y="-27" width="92" height="54" rx="11"
            fill="rgba(10,14,30,.9)" stroke={n.color} strokeWidth="1.2" strokeOpacity=".65" />
          <circle cx="-36" cy="-17" r="2.4" fill={n.color}>
            <animate attributeName="opacity" values="1;.2;1" dur="2s" repeatCount="indefinite" />
          </circle>
          <text y="-4" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700"
            fontFamily="'JetBrains Mono', monospace">{n.label}</text>
          {n.sub && (
            <text y="11" textAnchor="middle" fill="#64748b" fontSize="7.5"
              fontFamily="'JetBrains Mono', monospace">{n.sub}</text>
          )}
        </g>
      ))}
    </svg>
  );
}
