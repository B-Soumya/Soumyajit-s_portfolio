"use client";

import { useEffect, useRef } from "react";

/**
 * Custom cursor: a dot that tracks instantly + a ring that lags behind,
 * growing over links and buttons. Desktop pointers only.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const dot = dotRef.current!, ring = ringRef.current!;
    document.documentElement.classList.add("has-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, hot = false, raf = 0;
    const onMove = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      const t = e.target as HTMLElement;
      hot = !!t.closest("a, button, [role='button'], input, textarea, label");
    };
    const tick = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      dot.style.transform = `translate(${x}px, ${y}px)`;
      ring.style.transform = `translate(${rx}px, ${ry}px) scale(${hot ? 2.1 : 1})`;
      ring.style.opacity = hot ? "0.45" : "0.8";
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[200] -ml-[3px] -mt-[3px] hidden h-1.5 w-1.5 rounded-full bg-[#e0cbbb] mix-blend-difference [.has-cursor_&]:block" />
      <div ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[200] -ml-4 -mt-4 hidden h-8 w-8 rounded-full border border-[#e0cbbb] mix-blend-difference transition-[opacity] duration-200 [.has-cursor_&]:block" />
    </>
  );
}
