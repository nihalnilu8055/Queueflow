import { Suspense, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { MotionTier } from "@/hooks/use-motion-tier";
import { Stage } from "./Stage";
import { BRAND, makeRadialGlowTexture } from "./screen-texture";
import {
  makeCounterTexture,
  makeDigitalTicketTexture,
  makePaperTicketTexture,
} from "./transform-texture";

type ProgressRef = MutableRefObject<number>;

/** Paper ticket → digital token: a crossfading morph driven by before→after progress. */
function TicketMorph({ pRef }: { pRef: ProgressRef }) {
  const group = useRef<THREE.Group>(null);
  const paperMat = useRef<THREE.MeshStandardMaterial>(null);
  const digiMat = useRef<THREE.MeshBasicMaterial>(null);
  const glowMat = useRef<THREE.MeshBasicMaterial>(null);
  const paperTex = useMemo(() => makePaperTicketTexture(), []);
  const digiTex = useMemo(() => makeDigitalTicketTexture(), []);
  const glowTex = useMemo(() => makeRadialGlowTexture(), []);
  const cur = useRef(1);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const k = 1 - Math.pow(0.0009, delta);
    cur.current = THREE.MathUtils.lerp(cur.current, pRef.current, k);
    const p = cur.current;
    const t = state.clock.elapsedTime;
    g.position.y = THREE.MathUtils.lerp(-0.15, 0.3, p) + Math.sin(t * 1.2) * 0.05 * p;
    g.rotation.x = THREE.MathUtils.lerp(-0.85, 0, p);
    g.rotation.y = THREE.MathUtils.lerp(0.5, 0, p) + Math.sin(t * 0.8) * 0.04;
    g.rotation.z = THREE.MathUtils.lerp(-0.14, 0, p);
    const paperO = THREE.MathUtils.clamp(1 - p * 1.7, 0, 1);
    const digiO = THREE.MathUtils.clamp((p - 0.35) * 1.9, 0, 1);
    if (paperMat.current) paperMat.current.opacity = paperO;
    if (digiMat.current) digiMat.current.opacity = digiO;
    if (glowMat.current) glowMat.current.opacity = digiO * 0.6;
  });

  return (
    <group ref={group}>
      <mesh position={[0, 0, -0.9]}>
        <planeGeometry args={[5.5, 5.5]} />
        <meshBasicMaterial
          ref={glowMat}
          map={glowTex}
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[2.1, 1.36]} />
        <meshStandardMaterial
          ref={paperMat}
          map={paperTex}
          transparent
          roughness={0.95}
          metalness={0}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, 0, 0.03]}>
        <planeGeometry args={[2.1, 1.36]} />
        <meshBasicMaterial ref={digiMat} map={digiTex} transparent opacity={0} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Scroll-scrubbed particle burst that peaks as the ticket morphs. */
function Burst({ pRef }: { pRef: ProgressRef }) {
  const grp = useRef<THREE.Group>(null);
  const mat = useRef<THREE.PointsMaterial>(null);
  const positions = useMemo(() => {
    const n = 150;
    const a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      const r = 0.6 + Math.random() * 0.6;
      a[i * 3] = Math.sin(ph) * Math.cos(th) * r;
      a[i * 3 + 1] = Math.sin(ph) * Math.sin(th) * r * 0.7;
      a[i * 3 + 2] = Math.cos(ph) * r * 0.5;
    }
    return a;
  }, []);
  useFrame(() => {
    const p = pRef.current;
    const bell = Math.max(0, 1 - Math.abs(p - 0.5) / 0.26);
    if (grp.current) grp.current.scale.setScalar(0.3 + p * 2.4);
    if (mat.current) mat.current.opacity = bell * bell * 0.9;
  });
  return (
    <group ref={grp} position={[0, 0.1, 0]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={mat}
          color={BRAND.cyan}
          size={0.06}
          sizeAttenuation
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

/** One service counter; its display lights up as the room goes digital. */
function Counter({ x, delay, pRef }: { x: number; delay: number; pRef: ProgressRef }) {
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const tex = useMemo(() => makeCounterTexture(), []);
  useFrame(() => {
    if (mat.current)
      mat.current.opacity = THREE.MathUtils.clamp((pRef.current - delay) * 2.4, 0, 1);
  });
  return (
    <group position={[x, -1.2, -1.7]}>
      <RoundedBox args={[1.5, 0.5, 0.65]} radius={0.06} smoothness={3} position={[0, -0.25, 0]}>
        <meshStandardMaterial color="#0a2135" metalness={0.45} roughness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0.34, -0.06]}>
        <boxGeometry args={[0.96, 0.62, 0.05]} />
        <meshStandardMaterial color="#071726" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.34, -0.02]}>
        <planeGeometry args={[0.86, 0.54]} />
        <meshBasicMaterial ref={mat} map={tex} transparent opacity={0} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function TransformCanvas({ pRef, tier }: { pRef: ProgressRef; tier: MotionTier }) {
  return (
    <Stage tier={tier} cameraPosition={[0, 0.4, 8]} fov={40}>
      <Suspense fallback={null}>
        <Counter x={-2.9} delay={0.3} pRef={pRef} />
        <Counter x={0} delay={0.45} pRef={pRef} />
        <Counter x={2.9} delay={0.6} pRef={pRef} />
        <TicketMorph pRef={pRef} />
        {tier === "full" && <Burst pRef={pRef} />}
      </Suspense>
    </Stage>
  );
}
