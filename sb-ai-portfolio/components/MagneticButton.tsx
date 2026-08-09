"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost";
  external?: boolean;
};

/** Button that magnetically leans toward the cursor. */
export default function MagneticButton({ href, children, variant = "solid", external }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setOffset({
      x: (e.clientX - r.left - r.width / 2) * 0.28,
      y: (e.clientY - r.top - r.height / 2) * 0.28,
    });
  };

  const cls =
    variant === "solid"
      ? "bg-gradient-to-r from-cyan to-violet text-void font-bold shadow-[0_10px_36px_-12px_rgba(34,211,238,.7)]"
      : "border border-cyan/50 text-cyan hover:bg-cyan/10";

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseMove={onMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 240, damping: 18, mass: 0.6 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className={`inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm tracking-wide transition-colors ${cls}`}
    >
      {children}
    </motion.a>
  );
}
