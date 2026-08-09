"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/lib/hooks";

/** Noise-displaced wireframe blob — the "AI core" interlude. */
function Blob() {
  const mesh = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => new THREE.IcosahedronGeometry(1.9, 24), []);
  const base = useMemo(() => Float32Array.from(geo.attributes.position.array), [geo]);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
      const n =
        Math.sin(x * 2.1 + t * 1.1) * Math.cos(y * 2.3 + t * 0.9) * 0.5 +
        Math.sin((y + z) * 1.7 + t * 0.7) * 0.5;
      const s = 1 + n * 0.16;
      pos.array[i * 3] = x * s;
      pos.array[i * 3 + 1] = y * s;
      pos.array[i * 3 + 2] = z * s;
    }
    pos.needsUpdate = true;
    if (mesh.current) {
      mesh.current.rotation.y = t * 0.18 + pointer.x * 0.4;
      mesh.current.rotation.x = Math.sin(t * 0.2) * 0.15 + pointer.y * 0.25;
    }
  });

  return (
    <>
      <mesh ref={mesh} geometry={geo}>
        <meshBasicMaterial color="#e0cbbb" wireframe transparent opacity={0.3} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.05, 32, 32]} />
        <meshBasicMaterial color="#b0906f" transparent opacity={0.35} />
      </mesh>
      <mesh rotation-x={Math.PI / 2.4}>
        <torusGeometry args={[3.1, 0.012, 8, 160]} />
        <meshBasicMaterial color="#767263" transparent opacity={0.55} />
      </mesh>
    </>
  );
}

export default function AICore() {
  const reduced = usePrefersReducedMotion();
  if (reduced) return null;
  return (
    <div className="relative mx-auto h-[420px] max-w-6xl px-5" aria-hidden>
      <div className="absolute left-1/2 top-6 z-10 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[.4em] text-[#b0906f]">
        {"// the core"}
      </div>
      <Canvas camera={{ position: [0, 0, 6.2], fov: 50 }} dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
        <Blob />
      </Canvas>
      <div className="absolute inset-x-0 bottom-3 z-10 text-center font-mono text-[10.5px] uppercase tracking-[.5em] text-slate-600">
        Always learning · Always optimizing
      </div>
    </div>
  );
}
