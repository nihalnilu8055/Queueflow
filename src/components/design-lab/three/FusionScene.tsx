import { Suspense, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { MotionTier } from "@/hooks/use-motion-tier";
import { Stage } from "@/components/three/Stage";
import { BRAND, makeTicketTexture, makeRadialGlowTexture } from "@/components/three/screen-texture";
import { makeChipTexture } from "@/components/three/label-texture";

type NumRef = MutableRefObject<number>;

/** A 3D QueueFlow token that spins and tilts with scroll. */
function Token({ pRef }: { pRef: NumRef }) {
  const g = useRef<THREE.Group>(null);
  const tex = useMemo(() => makeTicketTexture(), []);
  useFrame((state, delta) => {
    if (!g.current) return;
    const p = pRef.current;
    const t = state.clock.elapsedTime;
    g.current.rotation.y += delta * 0.4;
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -0.1 + p * 0.5, 0.08);
    g.current.position.y = Math.sin(t * 0.9) * 0.1;
    g.current.scale.setScalar(THREE.MathUtils.lerp(1.1, 0.85, p));
  });
  return (
    <group ref={g}>
      <RoundedBox args={[2.6, 1.7, 0.14]} radius={0.12} smoothness={5}>
        <meshStandardMaterial color="#0a2138" metalness={0.6} roughness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0, 0.08]}>
        <planeGeometry args={[2.5, 1.6]} />
        <meshBasicMaterial map={tex} toneMapped={false} transparent />
      </mesh>
      <mesh position={[0, 0, -0.08]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[2.5, 1.6]} />
        <meshStandardMaterial color={BRAND.primary} metalness={0.5} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Chip({
  text,
  position,
  phase,
}: {
  text: string;
  position: [number, number, number];
  phase: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const tex = useMemo(() => makeChipTexture(text), [text]);
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + phase) * 0.2;
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5 + phase) * 0.06;
    }
  });
  return (
    <Float speed={1.5} floatIntensity={0.4} rotationIntensity={0.2}>
      <mesh ref={ref} position={position}>
        <planeGeometry args={[1.5, 0.46]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
    </Float>
  );
}

function Glow() {
  const tex = useMemo(() => makeRadialGlowTexture(BRAND.electric), []);
  return (
    <mesh position={[0, 0, -3]}>
      <planeGeometry args={[16, 12]} />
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

export default function FusionScene({
  progressRef,
  tier,
}: {
  progressRef: NumRef;
  tier: MotionTier;
}) {
  return (
    <Stage tier={tier} cameraPosition={[0, 0, 7]} fov={42}>
      <Suspense fallback={null}>
        <Glow />
        <Token pRef={progressRef} />
        <Chip text="Scan to join" position={[-2.6, 1.1, 0.5]} phase={0} />
        <Chip text="A‑042 · live" position={[2.5, -0.9, 0.6]} phase={2} />
      </Suspense>
    </Stage>
  );
}
