"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CHAT_FALLBACK, CHAT_KB, CHAT_SUGGESTIONS } from "@/data/profile";

type Msg = { from: "user" | "ai"; text: string };

/** Local intent matcher — scores KB entries by keyword hits. */
function answer(query: string): string {
  const q = query.toLowerCase();
  let best = { score: 0, text: CHAT_FALLBACK };
  for (const entry of CHAT_KB) {
    const score = entry.keywords.reduce((s, k) => s + (q.includes(k) ? 1 : 0), 0);
    if (score > best.score) best = { score, text: entry.answer };
  }
  return best.text;
}

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "ai", text: "Hi! I'm Soumyajit's portfolio AI. Ask me about his experience, projects, tech stack, or how to reach him." },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, thinking, open]);

  const send = (text: string) => {
    const q = text.trim();
    if (!q || thinking) return;
    setMsgs((m) => [...m, { from: "user", text: q }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "ai", text: answer(q) }]);
      setThinking(false);
    }, 650 + Math.random() * 500);
  };

  return (
    <>
      {/* launcher */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        aria-label="Open AI assistant"
        className="fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-cyan to-violet shadow-[0_12px_44px_-10px_rgba(34,211,238,.8)]"
      >
        <span className="text-xl">{open ? "✕" : "🤖"}</span>
        {!open && (
          <span className="absolute inset-0 animate-ping rounded-full bg-cyan/30" />
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="fixed bottom-24 right-4 z-[60] flex h-[480px] w-[min(94vw,380px)] flex-col overflow-hidden rounded-2xl border border-white/12 bg-panel/95 shadow-2xl backdrop-blur-2xl"
            role="dialog"
            aria-label="Ask Soumyajit's AI"
          >
            {/* header */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/[.03] px-4 py-3.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan to-violet text-base">
                🤖
              </div>
              <div>
                <div className="text-sm font-bold text-slate-100">Ask Soumyajit&apos;s AI</div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> online · knows the whole portfolio
                </div>
              </div>
            </div>

            {/* messages */}
            <div ref={bodyRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed ${
                    m.from === "user"
                      ? "ml-auto rounded-br-sm bg-gradient-to-r from-cyan/90 to-violet/90 text-void"
                      : "rounded-bl-sm border border-white/10 bg-white/[.05] text-slate-300"
                  }`}
                >
                  {m.text}
                </motion.div>
              ))}
              {thinking && (
                <div className="flex w-16 items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[.05] px-4 py-3">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ repeat: Infinity, duration: 1, delay: d * 0.2 }}
                      className="h-1.5 w-1.5 rounded-full bg-cyan"
                    />
                  ))}
                </div>
              )}
              {msgs.length === 1 && (
                <div className="space-y-2 pt-1">
                  {CHAT_SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="block w-full rounded-xl border border-cyan/25 bg-cyan/[.05] px-3.5 py-2 text-left text-xs text-cyan transition hover:bg-cyan/[.12]"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* input */}
            <form
              className="flex gap-2 border-t border-white/10 p-3"
              onSubmit={(e) => { e.preventDefault(); send(input); }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills…"
                aria-label="Ask the assistant"
                className="flex-1 rounded-xl border border-white/10 bg-white/[.05] px-3.5 py-2.5 text-[13px] text-slate-200 placeholder:text-slate-600 outline-none focus:border-cyan/50"
              />
              <button
                type="submit"
                aria-label="Send"
                className="rounded-xl bg-gradient-to-r from-cyan to-violet px-4 font-bold text-void transition hover:brightness-110"
              >
                ➤
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
