import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { MotionTier } from "@/hooks/use-motion-tier";
import { Stage } from "./Stage";
import { BRAND, makeRadialGlowTexture } from "./screen-texture";
import { makeChipTexture } from "./label-texture";

type Pointer = MutableRefObject<{ x: number; y: number }>;

const N = 5;
const RADIUS = 2.7;
const NODES = Array.from({ length: N }, (_, i) => {
  const a = -Math.PI / 2 + (i / N) * Math.PI * 2;
  return new THREE.Vector3(Math.cos(a) * RADIUS, Math.sin(a) * RADIUS * 0.8, i % 2 ? 0.35 : -0.35);
});
const CENTER = new THREE.Vector3(0, 0, 0);

function Pulse({ to, offset }: { to: THREE.Vector3; offset: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const m = ref.current;
    if (!m) return;
    const f = (state.clock.elapsedTime * 0.45 + offset) % 1;
    m.position.lerpVectors(CENTER, to, f);
    (m.material as THREE.MeshBasicMaterial).opacity = Math.sin(f * Math.PI);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.08, 12, 12]} />
      <meshBasicMaterial color={BRAND.cyan} transparent toneMapped={false} />
    </mesh>
  );
}

function Node({ pos, label }: { pos: THREE.Vector3; label: string }) {
  const tex = useMemo(() => makeChipTexture(label), [label]);
  return (
    <group position={pos}>
      <RoundedBox args={[0.62, 0.62, 0.62]} radius={0.1} smoothness={4}>
        <meshStandardMaterial color="#ffffff" metalness={0.2} roughness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0, 0.32]}>
        <boxGeometry args={[0.3, 0.3, 0.02]} />
        <meshStandardMaterial
          color={BRAND.primary}
          emissive={BRAND.primary}
          emissiveIntensity={0.3}
        />
      </mesh>
      <Billboard position={[0, 0.62, 0]}>
        <mesh>
          <planeGeometry args={[1.25, 0.38]} />
          <meshBasicMaterial map={tex} transparent toneMapped={false} />
        </mesh>
      </Billboard>
    </group>
  );
}

function Graph({ pointer }: { pointer: Pointer }) {
  const group = useRef<THREE.Group>(null);
  const centerTex = useMemo(() => makeChipTexture("One account", { dark: true }), []);
  const glowTex = useMemo(() => makeRadialGlowTexture(), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const k = 1 - Math.pow(0.003, delta);
    g.rotation.y = THREE.MathUtils.lerp(
      g.rotation.y,
      state.clock.elapsedTime * 0.07 + pointer.current.x * 0.35,
      k,
    );
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.08 - pointer.current.y * 0.2, k);
  });

  return (
    <group ref={group}>
      {/* glow behind centre */}
      <mesh position={[0, 0, -0.6]}>
        <planeGeometry args={[5, 5]} />
        <meshBasicMaterial
          map={glowTex}
          transparent
          opacity={0.45}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* connection lines */}
      {NODES.map((p, i) => (
        <Line
          key={`l-${i}`}
          points={[CENTER, p]}
          color={BRAND.cyan}
          lineWidth={1.1}
          transparent
          opacity={0.28}
        />
      ))}
      {NODES.map((p, i) => (
        <Pulse key={`p-${i}`} to={p} offset={i / N} />
      ))}

      {/* branch nodes */}
      {NODES.map((p, i) => (
        <Node key={`n-${i}`} pos={p} label={`Branch ${i + 1}`} />
      ))}

      {/* centre node */}
      <group>
        <RoundedBox args={[1.05, 1.05, 1.05]} radius={0.16} smoothness={5}>
          <meshStandardMaterial
            color="#071b32"
            metalness={0.6}
            roughness={0.35}
            emissive={BRAND.cyan}
            emissiveIntensity={0.12}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.54]}>
          <circleGeometry args={[0.26, 32]} />
          <meshBasicMaterial color={BRAND.cyan} toneMapped={false} />
        </mesh>
        <Billboard position={[0, 0.95, 0]}>
          <mesh>
            <planeGeometry args={[1.5, 0.46]} />
            <meshBasicMaterial map={centerTex} transparent toneMapped={false} />
          </mesh>
        </Billboard>
      </group>
    </group>
  );
}

export default function BranchCanvas({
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
    <Stage tier={tier} cameraPosition={[0, 0, 8.8]} fov={42}>
      <Suspense fallback={null}>
        <Graph pointer={pointer} />
      </Suspense>
    </Stage>
  );
}
