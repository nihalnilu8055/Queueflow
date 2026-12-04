import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { MotionTier } from "@/hooks/use-motion-tier";
import { Stage } from "@/components/three/Stage";
import {
  BRAND,
  makePhoneScreenTexture,
  makeRadialGlowTexture,
} from "@/components/three/screen-texture";

type NumRef = MutableRefObject<number>;
type Pointer = MutableRefObject<{ x: number; y: number }>;

/** Floating phone showing the real QueueFlow customer screen. */
function ProductPhone({ pRef, pointer }: { pRef: NumRef; pointer: Pointer }) {
  const g = useRef<THREE.Group>(null);
  const tex = useMemo(() => makePhoneScreenTexture(), []);
  const cur = useRef(0);
  useFrame((state, delta) => {
    if (!g.current) return;
    const k = 1 - Math.pow(0.002, delta);
    cur.current = THREE.MathUtils.lerp(cur.current, pRef.current, k);
    const p = cur.current;
    const t = state.clock.elapsedTime;
    g.current.position.x = THREE.MathUtils.lerp(0, -1.9, p) + pointer.current.x * 0.2;
    g.current.position.y = Math.sin(t * 0.8) * 0.1;
    g.current.rotation.y = THREE.MathUtils.lerp(0.35, -0.2, p) + pointer.current.x * 0.12;
    g.current.rotation.x = -0.05 - pointer.current.y * 0.1;
  });
  return (
    <group ref={g} scale={1}>
      <RoundedBox args={[1.9, 3.9, 0.22]} radius={0.26} smoothness={6}>
        <meshStandardMaterial color="#eef6fb" metalness={0.7} roughness={0.25} />
      </RoundedBox>
      <mesh position={[0, 0, 0.13]}>
        <planeGeometry args={[1.62, 3.56]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Glass dashboard card with floating 3D analytics bars. */
function DashCard({ pRef, pointer, tier }: { pRef: NumRef; pointer: Pointer; tier: MotionTier }) {
  const g = useRef<THREE.Group>(null);
  const bars = useRef<(THREE.Mesh | null)[]>([]);
  const H = [0.5, 0.78, 0.6, 1, 0.72, 0.9, 0.66];
  const cur = useRef(0);
  useFrame((state, delta) => {
    if (!g.current) return;
    const k = 1 - Math.pow(0.002, delta);
    cur.current = THREE.MathUtils.lerp(cur.current, pRef.current, k);
    const p = cur.current;
    const t = state.clock.elapsedTime;
    g.current.position.x = THREE.MathUtils.lerp(2.1, 1.1, p) + pointer.current.x * 0.25;
    g.current.position.y = 0.5 + Math.sin(t * 0.7 + 1) * 0.12;
    g.current.rotation.y = THREE.MathUtils.lerp(-0.4, -0.1, p) + pointer.current.x * 0.1;
    g.current.rotation.x = -0.08 - pointer.current.y * 0.08;
    bars.current.forEach((m, i) => {
      if (!m) return;
      const h = Math.max(0.05, H[i]! * (0.5 + p * 0.5) * (1 + Math.sin(t * 1.6 + i) * 0.08)) * 0.9;
      m.scale.y = h;
      m.position.y = h / 2 - 0.55;
    });
  });
  return (
    <Float speed={1.3} rotationIntensity={0.15} floatIntensity={0.3}>
      <group ref={g} position={[2.1, 0.5, 0.4]}>
        {/* glass panel */}
        <RoundedBox args={[2.5, 1.7, 0.08]} radius={0.12} smoothness={5}>
          <meshPhysicalMaterial
            color="#0a2138"
            transparent
            opacity={0.55}
            transmission={0.4}
            thickness={0.6}
            roughness={0.18}
            metalness={0.1}
            clearcoat={1}
          />
        </RoundedBox>
        {/* bars */}
        <group position={[-0.72, 0, 0.1]}>
          {H.map((_, i) => (
            <mesh
              key={i}
              ref={(el) => {
                bars.current[i] = el;
              }}
              position={[i * 0.24, 0, 0]}
            >
              <boxGeometry args={[0.14, 1, 0.08]} />
              <meshStandardMaterial
                color={BRAND.cyan}
                emissive={BRAND.cyan}
                emissiveIntensity={tier === "lite" ? 0.3 : 0.6}
                toneMapped={false}
              />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
}

function Glow() {
  const tex = useMemo(() => makeRadialGlowTexture(BRAND.primary), []);
  return (
    <mesh position={[1, 0.4, -3]}>
      <planeGeometry args={[16, 12]} />
      <meshBasicMaterial
        map={tex}
        transparent
        opacity={0.5}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

export default function IntelScene({
  progressRef,
  tier,
  pointerFine,
}: {
  progressRef: NumRef;
  tier: MotionTier;
  pointerFine: boolean;
}) {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (!pointerFine) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerFine]);
  return (
    <Stage tier={tier} cameraPosition={[0, 0, 8]} fov={42}>
      <Suspense fallback={null}>
        <Glow />
        <ProductPhone pRef={progressRef} pointer={pointer} />
        <DashCard pRef={progressRef} pointer={pointer} tier={tier} />
      </Suspense>
    </Stage>
  );
}
