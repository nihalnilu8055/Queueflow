import { Suspense, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { MotionTier } from "@/hooks/use-motion-tier";
import { Stage } from "./Stage";
import { BRAND } from "./screen-texture";

type NumRef = MutableRefObject<number>;

const HEIGHTS = [0.45, 0.7, 0.55, 0.92, 0.66, 1.0, 0.78, 0.88, 0.6, 0.82, 0.5];

/** Animated 3D bar chart — abstract, illustrative data rhythm (no figures claimed). */
function Bars({ kRef }: { kRef: NumRef }) {
  const n = HEIGHTS.length;
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const colors = useMemo(
    () =>
      HEIGHTS.map((_, i) =>
        new THREE.Color().lerpColors(
          new THREE.Color(BRAND.primary),
          new THREE.Color(BRAND.cyan),
          i / (n - 1),
        ),
      ),
    [n],
  );
  useFrame((state) => {
    const k = kRef.current;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < n; i++) {
      const m = refs.current[i];
      if (!m) continue;
      const breathe = 1 + Math.sin(t * 1.4 + i * 0.5) * 0.07;
      const h = Math.max(0.03, HEIGHTS[i]! * k * breathe) * 3.2;
      m.scale.y = h;
      m.position.y = h / 2 - 2.1;
    }
  });
  return (
    <group position={[0, 0, -2.4]} rotation={[0.12, -0.22, 0]}>
      {HEIGHTS.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          position={[(i - (n - 1) / 2) * 0.82, 0, 0]}
        >
          <boxGeometry args={[0.44, 1, 0.44]} />
          <meshStandardMaterial
            color={colors[i]!}
            emissive={colors[i]!}
            emissiveIntensity={0.4}
            metalness={0.3}
            roughness={0.4}
            transparent
            opacity={0.95}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Rotating data rings in an upper corner. */
function Rings({ kRef }: { kRef: NumRef }) {
  const full = useRef<THREE.Mesh>(null);
  const arc = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    const k = kRef.current;
    if (full.current) {
      full.current.rotation.z += delta * 0.25;
      (full.current.material as THREE.MeshBasicMaterial).opacity = k * 0.4;
    }
    if (arc.current) {
      arc.current.rotation.z -= delta * 0.5;
      arc.current.rotation.x = 0.4 + Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      (arc.current.material as THREE.MeshBasicMaterial).opacity = k * 0.8;
    }
  });
  return (
    <group position={[3.4, 1.7, -2.5]} rotation={[0.4, 0, 0]}>
      <mesh ref={full}>
        <torusGeometry args={[1.2, 0.04, 16, 90]} />
        <meshBasicMaterial color={BRAND.primary} transparent opacity={0} toneMapped={false} />
      </mesh>
      <mesh ref={arc}>
        <torusGeometry args={[0.95, 0.07, 16, 60, Math.PI * 1.3]} />
        <meshBasicMaterial color={BRAND.cyan} transparent opacity={0} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Particles({ kRef }: { kRef: NumRef }) {
  const ref = useRef<THREE.Points>(null);
  const mat = useRef<THREE.PointsMaterial>(null);
  const positions = useMemo(() => {
    const count = 110;
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3] = (Math.random() - 0.5) * 12;
      a[i * 3 + 1] = (Math.random() - 0.5) * 7;
      a[i * 3 + 2] = (Math.random() - 0.5) * 4 - 2;
    }
    return a;
  }, []);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    if (mat.current) mat.current.opacity = kRef.current * 0.5;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={mat}
        color={BRAND.cyan}
        size={0.04}
        sizeAttenuation
        transparent
        opacity={0}
        depthWrite={false}
      />
    </points>
  );
}

export default function DashboardCanvas({ kRef, tier }: { kRef: NumRef; tier: MotionTier }) {
  return (
    <Stage tier={tier} cameraPosition={[0, 0, 7]} fov={44}>
      <Suspense fallback={null}>
        <Bars kRef={kRef} />
        <Rings kRef={kRef} />
        {tier === "full" && <Particles kRef={kRef} />}
      </Suspense>
    </Stage>
  );
}
