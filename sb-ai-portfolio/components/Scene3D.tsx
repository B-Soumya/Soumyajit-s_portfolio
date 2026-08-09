"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useIsMobile, usePrefersReducedMotion } from "@/lib/hooks";

/* ------------------------------------------------------------------ */
/* Neural network: nodes on a sphere-ish cloud, pulsing links, signals  */
/* ------------------------------------------------------------------ */
function NeuralNetwork({ count }: { count: number }) {
  const group = useRef<THREE.Group>(null);

  const { nodePositions, linkGeo, signals } = useMemo(() => {
    const rng = (min: number, max: number) => min + Math.random() * (max - min);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      // layered cloud — denser core, sparse halo
      const r = Math.pow(Math.random(), 0.6) * 9 + 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(rng(-1, 1));
      pts.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta) * 1.5,
          r * Math.sin(phi) * Math.sin(theta) * 0.85,
          r * Math.cos(phi),
        ),
      );
    }
    // links between close nodes
    const linkVerts: number[] = [];
    const linkPairs: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 4.2 && linkPairs.length < count * 2) {
          linkVerts.push(...pts[i].toArray(), ...pts[j].toArray());
          linkPairs.push([pts[i], pts[j]]);
        }
      }
    }
    const lg = new THREE.BufferGeometry();
    lg.setAttribute("position", new THREE.Float32BufferAttribute(linkVerts, 3));
    // signal pulses travelling along random links
    const sig = Array.from({ length: Math.min(14, linkPairs.length) }, () => ({
      pair: linkPairs[Math.floor(Math.random() * linkPairs.length)],
      speed: rng(0.3, 0.9),
      offset: Math.random(),
    }));
    return { nodePositions: pts, linkGeo: lg, signals: sig };
  }, [count]);

  const nodeGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setFromPoints(nodePositions);
    return g;
  }, [nodePositions]);

  const signalRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = t * 0.055 + pointer.x * 0.32;
      group.current.rotation.x = Math.sin(t * 0.14) * 0.1 + pointer.y * 0.18;
    }
    signals.forEach((s, i) => {
      const m = signalRefs.current[i];
      if (!m) return;
      const p = (t * s.speed + s.offset) % 1;
      m.position.lerpVectors(s.pair[0], s.pair[1], p);
      const sc = Math.sin(p * Math.PI);
      m.scale.setScalar(0.5 + sc * 0.9);
    });
  });

  return (
    <group ref={group}>
      <points geometry={nodeGeo}>
        <pointsMaterial color="#22d3ee" size={0.14} transparent opacity={0.95}
          blending={THREE.AdditiveBlending} depthWrite={false} sizeAttenuation />
      </points>
      <lineSegments geometry={linkGeo}>
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.16}
          blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
      {signals.map((_, i) => (
        <mesh key={i} ref={(el) => { signalRefs.current[i] = el; }}>
          <sphereGeometry args={[0.09, 8, 8]} />
          <meshBasicMaterial color="#e879f9" transparent opacity={0.95}
            blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Ambient star dust                                                    */
/* ------------------------------------------------------------------ */
function StarDust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) arr[i] = (Math.random() - 0.5) * 70;
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, [count]);

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.008;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color="#8b5cf6" size={0.06} transparent opacity={0.6}
        blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* Camera: smooth drift + mouse follow                                  */
/* ------------------------------------------------------------------ */
function CameraRig() {
  const { camera, pointer } = useThree();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    camera.position.x += (pointer.x * 2.2 + Math.sin(t * 0.16) * 0.9 - camera.position.x) * 0.04;
    camera.position.y += (-pointer.y * 1.4 + Math.cos(t * 0.12) * 0.5 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/* ------------------------------------------------------------------ */
export default function Scene3D() {
  const mobile = useIsMobile();
  const reduced = usePrefersReducedMotion();
  const nodes = mobile ? 60 : 130;
  const dust = mobile ? 150 : 420;

  if (reduced) {
    return <div className="absolute inset-0 grid-bg" aria-hidden />;
  }

  return (
    <div className="absolute inset-0" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 17], fov: 55 }}
        dpr={[1, mobile ? 1.5 : 2]}
        gl={{ antialias: !mobile, powerPreference: "high-performance", alpha: true }}
      >
        <fog attach="fog" args={["#04060e", 14, 46]} />
        <NeuralNetwork count={nodes} />
        <StarDust count={dust} />
        <CameraRig />
      </Canvas>
    </div>
  );
}
