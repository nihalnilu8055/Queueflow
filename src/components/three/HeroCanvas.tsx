import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { MotionTier } from "@/hooks/use-motion-tier";
import { Stage } from "./Stage";
import { makePhoneScreenTexture, makeRadialGlowTexture, makeTicketTexture } from "./screen-texture";

type Pointer = MutableRefObject<{ x: number; y: number }>;

function Phone({ pointer }: { pointer: Pointer }) {
  const group = useRef<THREE.Group>(null);
  const tex = useMemo(() => makePhoneScreenTexture(), []);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const { x, y } = pointer.current;
    // frame-rate-independent easing toward the pointer-driven target
    const k = 1 - Math.pow(0.0015, delta);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, -0.28 + x * 0.5, k);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -y * 0.3, k);
  });

  return (
    <group ref={group} rotation={[0, -0.28, 0]}>
      {/* Body */}
      <RoundedBox args={[2.15, 4.4, 0.24]} radius={0.22} smoothness={5}>
        <meshStandardMaterial color="#0b2138" metalness={0.82} roughness={0.3} />
      </RoundedBox>
      {/* Screen */}
      <mesh position={[0, 0, 0.126]}>
        <planeGeometry args={[1.9, 4.08]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      {/* Notch */}
      <mesh position={[0, 1.86, 0.132]}>
        <boxGeometry args={[0.5, 0.12, 0.04]} />
        <meshStandardMaterial color="#05101d" metalness={0.4} roughness={0.6} />
      </mesh>
      {/* Side button */}
      <mesh position={[1.1, 0.55, 0]}>
        <boxGeometry args={[0.05, 0.55, 0.12]} />
        <meshStandardMaterial color="#0a1c30" metalness={0.7} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Ticket() {
  const tex = useMemo(() => makeTicketTexture(), []);
  return (
    <Float speed={2.2} rotationIntensity={0.5} floatIntensity={0.9}>
      <group position={[2.55, 1.15, -0.4]} rotation={[0.05, -0.5, 0.09]}>
        <RoundedBox args={[1.55, 0.98, 0.09]} radius={0.1} smoothness={4}>
          <meshStandardMaterial color="#0a2135" metalness={0.5} roughness={0.42} />
        </RoundedBox>
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[1.55, 0.97]} />
          <meshBasicMaterial map={tex} toneMapped={false} transparent />
        </mesh>
      </group>
    </Float>
  );
}

function Glow() {
  const tex = useMemo(() => makeRadialGlowTexture(), []);
  return (
    <mesh position={[0.3, -0.2, -1.4]}>
      <planeGeometry args={[10, 12]} />
      <meshBasicMaterial
        map={tex}
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

export default function HeroCanvas({
  tier,
  pointerFine,
}: {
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
    <Stage tier={tier}>
      <Suspense fallback={null}>
        <Glow />
        <Float speed={1.4} rotationIntensity={0.14} floatIntensity={0.55}>
          <Phone pointer={pointer} />
        </Float>
        {tier === "full" && <Ticket />}
      </Suspense>
    </Stage>
  );
}
