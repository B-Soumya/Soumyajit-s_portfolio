"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Billboard, Text } from "@react-three/drei";
import * as THREE from "three";
import { PROFILE } from "@/data/profile";
import { useIsMobile, usePrefersReducedMotion } from "@/lib/hooks";

const COLORS = ["#22d3ee", "#e879f9", "#8b5cf6", "#34d399", "#fbbf24"];

function Word({ pos, label, color }: { pos: THREE.Vector3; label: string; color: string }) {
  const [hover, setHover] = useState(false);
  return (
    <Billboard position={pos}>
      <Text
        font="/fonts/space-grotesk.woff"
        fontSize={hover ? 0.62 : 0.46}
        color={hover ? "#ffffff" : color}
        anchorX="center"
        anchorY="middle"
        outlineWidth={hover ? 0.02 : 0}
        outlineColor={color}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
      >
        {label}
      </Text>
    </Billboard>
  );
}

function Cloud() {
  const group = useRef<THREE.Group>(null);
  const words = useMemo(() => {
    const R = 5.4;
    return PROFILE.cloudSkills.map((label, i) => {
      const n = PROFILE.cloudSkills.length;
      const y = 1 - (i / (n - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const theta = i * 2.39996;
      return {
        label,
        color: COLORS[i % COLORS.length],
        pos: new THREE.Vector3(Math.cos(theta) * rad * R, y * R, Math.sin(theta) * rad * R),
      };
    });
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.rotation.y = t * 0.12 + pointer.x * 0.55;
    group.current.rotation.x = pointer.y * 0.3;
  });

  return (
    <group ref={group}>
      {words.map((w) => (
        <Word key={w.label} {...w} />
      ))}
      <mesh>
        <sphereGeometry args={[5.0, 18, 18]} />
        <meshBasicMaterial color="#1e2a4a" wireframe transparent opacity={0.3} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.9, 24, 24]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

export default function SkillCloud() {
  const mobile = useIsMobile();
  const reduced = usePrefersReducedMotion();

  if (reduced || mobile) {
    // touch-friendly fallback: chip cloud
    return (
      <div className="flex flex-wrap justify-center gap-2.5 py-6">
        {PROFILE.cloudSkills.map((s, i) => (
          <span
            key={s}
            className="rounded-full border border-white/10 bg-white/[.04] px-4 py-1.5 font-mono text-xs text-slate-300"
            style={{ borderColor: `${COLORS[i % COLORS.length]}44` }}
          >
            {s}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="h-[420px] cursor-grab active:cursor-grabbing" aria-hidden>
      <Canvas camera={{ position: [0, 0, 12], fov: 50 }} dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
        <Cloud />
      </Canvas>
      <div className="text-center font-mono text-[10px] tracking-[.25em] text-slate-600">
        MOVE YOUR CURSOR ✦ THE CLOUD FOLLOWS
      </div>
    </div>
  );
}
