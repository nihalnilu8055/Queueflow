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
  makeTicketTexture,
} from "@/components/three/screen-texture";

type NumRef = MutableRefObject<number>;
type Pointer = MutableRefObject<{ x: number; y: number }>;

/** Cinematic chrome-and-glass smartphone that dollies + rotates with scroll. */
function ChromePhone({ pRef, pointer }: { pRef: NumRef; pointer: Pointer }) {
  const group = useRef<THREE.Group>(null);
  const screenMat = useRef<THREE.MeshBasicMaterial>(null);
  const tex = useMemo(() => makePhoneScreenTexture(), []);
  const cur = useRef(0);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const k = 1 - Math.pow(0.0015, delta);
    cur.current = THREE.MathUtils.lerp(cur.current, pRef.current, k);
    const p = cur.current;
    const t = state.clock.elapsedTime;
    // scroll drives a slow turn + vertical drift; pointer adds parallax
    g.rotation.y =
      THREE.MathUtils.lerp(-0.5, 0.6, p) + pointer.current.x * 0.25 + Math.sin(t * 0.4) * 0.05;
    g.rotation.x = THREE.MathUtils.lerp(0.18, -0.12, p) - pointer.current.y * 0.15;
    g.rotation.z = THREE.MathUtils.lerp(0.12, -0.08, p);
    g.position.y = Math.sin(t * 0.8) * 0.08 + THREE.MathUtils.lerp(-0.1, 0.15, p);
    if (screenMat.current) screenMat.current.opacity = 0.35 + p * 0.65;
  });

  return (
    <group ref={group} scale={1.15}>
      {/* chrome body */}
      <RoundedBox args={[2.1, 4.3, 0.26]} radius={0.3} smoothness={6}>
        <meshStandardMaterial
          color="#cfe6f4"
          metalness={1}
          roughness={0.14}
          envMapIntensity={1.2}
        />
      </RoundedBox>
      {/* inner bezel */}
      <RoundedBox args={[1.92, 4.12, 0.3]} radius={0.24} smoothness={5} position={[0, 0, 0.02]}>
        <meshStandardMaterial color="#071320" metalness={0.5} roughness={0.5} />
      </RoundedBox>
      {/* screen */}
      <mesh position={[0, 0, 0.19]}>
        <planeGeometry args={[1.78, 3.96]} />
        <meshBasicMaterial ref={screenMat} map={tex} transparent toneMapped={false} />
      </mesh>
      {/* notch */}
      <mesh position={[0, 1.78, 0.2]}>
        <boxGeometry args={[0.5, 0.12, 0.04]} />
        <meshStandardMaterial color="#02080f" />
      </mesh>
      {/* side button */}
      <mesh position={[1.06, 0.7, 0]}>
        <boxGeometry args={[0.06, 0.5, 0.14]} />
        <meshStandardMaterial color="#9fc4dc" metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}

/** Floating glass queue ticket. */
function GlassTicket({ pRef }: { pRef: NumRef }) {
  const mesh = useRef<THREE.Mesh>(null);
  const tex = useMemo(() => makeTicketTexture(), []);
  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    const p = pRef.current;
    mesh.current.position.x = 2.4 - p * 0.6;
    mesh.current.position.y = 1.1 + Math.sin(t * 0.9) * 0.18;
    mesh.current.rotation.z = Math.sin(t * 0.6) * 0.12 - 0.12;
    mesh.current.rotation.y = Math.sin(t * 0.5) * 0.3;
  });
  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={mesh} position={[2.4, 1.1, 1]}>
        <planeGeometry args={[1.5, 0.95]} />
        <meshPhysicalMaterial
          map={tex}
          transparent
          transmission={0.3}
          thickness={0.5}
          roughness={0.15}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.2}
          toneMapped={false}
        />
      </mesh>
    </Float>
  );
}

function Particles({ tier }: { tier: MotionTier }) {
  const ref = useRef<THREE.Points>(null);
  const count = tier === "lite" ? 120 : 260;
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3] = (Math.random() - 0.5) * 16;
      a[i * 3 + 1] = (Math.random() - 0.5) * 11;
      a[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    return a;
  }, [count]);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.03;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.1;
    }
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={BRAND.cyan}
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Glow() {
  const tex = useMemo(() => makeRadialGlowTexture(BRAND.electric), []);
  return (
    <mesh position={[0, 0, -4]}>
      <planeGeometry args={[18, 14]} />
      <meshBasicMaterial
        map={tex}
        transparent
        opacity={0.6}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

export default function FutureScene({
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
    <Stage tier={tier} cameraPosition={[0, 0, 8.4]} fov={40}>
      <Suspense fallback={null}>
        <Glow />
        <ChromePhone pRef={progressRef} pointer={pointer} />
        <GlassTicket pRef={progressRef} />
        <Particles tier={tier} />
      </Suspense>
    </Stage>
  );
}
