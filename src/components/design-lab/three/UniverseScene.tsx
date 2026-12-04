import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, Line, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { MotionTier } from "@/hooks/use-motion-tier";
import { Stage } from "@/components/three/Stage";
import { BRAND } from "@/components/three/screen-texture";
import { makeChipTexture } from "@/components/three/label-texture";

type NumRef = MutableRefObject<number>;
type Pointer = MutableRefObject<{ x: number; y: number }>;

/** Camera waypoints — overview + four stations the visitor can jump between. */
const WAYPOINTS: { pos: [number, number, number]; look: [number, number, number] }[] = [
  { pos: [0, 5.5, 11], look: [0, 0.4, 0] }, // 0 overview
  { pos: [-5.2, 2.2, 4.5], look: [-5.2, 1, 0] }, // 1 reception
  { pos: [0.5, 2, 5], look: [0.5, 0.8, -1.5] }, // 2 counters
  { pos: [4.6, 2, 5], look: [4.6, 0.6, 0] }, // 3 waiting
  { pos: [0, 2.6, 6.2], look: [0, 2.2, -4] }, // 4 lobby
];

function Label({
  text,
  position,
  dark = false,
}: {
  text: string;
  position: [number, number, number];
  dark?: boolean;
}) {
  const tex = useMemo(() => makeChipTexture(text, { dark }), [text, dark]);
  return (
    <Billboard position={position}>
      <mesh>
        <planeGeometry args={[1.5, 0.46]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
    </Billboard>
  );
}

/** A service counter block with a lit token screen. */
function Counter({ x, token }: { x: number; token: string }) {
  const tex = useMemo(() => makeChipTexture(token, { dark: true }), [token]);
  return (
    <group position={[x, 0, -1.5]}>
      <RoundedBox args={[1.5, 1, 0.8]} radius={0.08} smoothness={3} position={[0, 0.5, 0]}>
        <meshStandardMaterial color="#0c2a45" metalness={0.4} roughness={0.5} />
      </RoundedBox>
      <mesh position={[0, 1.25, 0.1]}>
        <planeGeometry args={[0.95, 0.42]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.25, 0.05]}>
        <planeGeometry args={[1.05, 0.52]} />
        <meshStandardMaterial color="#04101d" metalness={0.5} roughness={0.4} />
      </mesh>
    </group>
  );
}

function FloatingToken({
  text,
  position,
  phase,
}: {
  text: string;
  position: [number, number, number];
  phase: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const tex = useMemo(() => makeChipTexture(text), [text]);
  useFrame((state) => {
    if (ref.current)
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.9 + phase) * 0.22;
  });
  return (
    <group ref={ref} position={position}>
      <Billboard>
        <mesh>
          <planeGeometry args={[1.2, 0.4]} />
          <meshBasicMaterial map={tex} transparent toneMapped={false} />
        </mesh>
      </Billboard>
    </group>
  );
}

function World({ selRef, pointer, tier }: { selRef: NumRef; pointer: Pointer; tier: MotionTier }) {
  const look = useRef(new THREE.Vector3(0, 0.4, 0));

  useFrame((state, delta) => {
    const wp = WAYPOINTS[Math.max(0, Math.min(WAYPOINTS.length - 1, Math.round(selRef.current)))]!;
    const k = 1 - Math.pow(0.02, delta);
    const [px, py, pz] = wp.pos;
    const parX = pointer.current.x * 0.8;
    const parY = pointer.current.y * 0.5;
    state.camera.position.lerp(new THREE.Vector3(px + parX, py + parY, pz), k);
    look.current.lerp(new THREE.Vector3(...wp.look), k);
    state.camera.lookAt(look.current);
  });

  const lineColor = BRAND.cyan;
  return (
    <group>
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#061322" metalness={0.2} roughness={0.9} />
      </mesh>
      <gridHelper args={[40, 40, "#13395c", "#0c2238"]} position={[0, 0.01, 0]} />

      {/* reception */}
      <group position={[-5.2, 0, 0]}>
        <RoundedBox args={[2.4, 1.1, 1.1]} radius={0.1} smoothness={3} position={[0, 0.55, 0]}>
          <meshStandardMaterial color="#0f3152" metalness={0.5} roughness={0.4} />
        </RoundedBox>
        <mesh position={[0, 1.25, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 1, 8]} />
          <meshStandardMaterial
            color={BRAND.cyan}
            emissive={BRAND.cyan}
            emissiveIntensity={0.6}
            toneMapped={false}
          />
        </mesh>
        <Label text="Reception" position={[0, 2, 0]} dark />
      </group>

      {/* counters */}
      <Counter x={-1.4} token="A‑039" />
      <Counter x={0.5} token="A‑040" />
      <Counter x={2.4} token="B‑116" />
      <Label text="Service counters" position={[0.5, 2.1, -1.5]} dark />

      {/* waiting area */}
      <group position={[5, 0, 0.5]}>
        {[0, 1, 2].map((i) => (
          <RoundedBox
            key={i}
            args={[0.7, 0.3, 0.7]}
            radius={0.06}
            smoothness={2}
            position={[(i - 1) * 0.9, 0.15, 0]}
          >
            <meshStandardMaterial color="#123a5c" metalness={0.3} roughness={0.6} />
          </RoundedBox>
        ))}
        <FloatingToken text="A‑041" position={[-0.6, 1.4, 0]} phase={0} />
        <FloatingToken text="A‑042" position={[0.8, 1.7, 0.3]} phase={2} />
        <Label text="Waiting area" position={[0, 2.5, 0]} dark />
      </group>

      {/* lobby screen */}
      <group position={[0, 0, -4]}>
        <RoundedBox args={[3.4, 2, 0.14]} radius={0.08} smoothness={3} position={[0, 2.2, 0]}>
          <meshStandardMaterial color="#030c17" metalness={0.5} roughness={0.4} />
        </RoundedBox>
        <mesh position={[0, 2.5, 0.09]}>
          <planeGeometry args={[2.9, 0.9]} />
          <meshBasicMaterial color={BRAND.navy} toneMapped={false} />
        </mesh>
        <Label text="Now serving · A‑039" position={[0, 2.5, 0.12]} dark />
        <Label text="Lobby display" position={[0, 1.2, 0.12]} />
      </group>

      {/* animated flow lines reception -> counters -> lobby */}
      <FlowLine from={[-5.2, 0.6, 0]} to={[0.5, 0.6, -1.5]} color={lineColor} />
      <FlowLine from={[0.5, 0.6, -1.5]} to={[0, 2.2, -3.9]} color={lineColor} />
      <FlowLine from={[0.5, 0.6, -1.5]} to={[5, 0.6, 0.5]} color={BRAND.electric} />

      {/* soft key light accent */}
      <pointLight
        position={[0, 6, 4]}
        intensity={tier === "lite" ? 40 : 80}
        distance={30}
        color={BRAND.cyan}
      />
    </group>
  );
}

function FlowLine({
  from,
  to,
  color,
}: {
  from: [number, number, number];
  to: [number, number, number];
  color: string;
}) {
  const lineRef = useRef<THREE.Object3D & { material?: { dashOffset: number } }>(null);
  const points = useMemo(() => {
    const mid = new THREE.Vector3(
      (from[0] + to[0]) / 2,
      Math.max(from[1], to[1]) + 1.2,
      (from[2] + to[2]) / 2,
    );
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...from),
      mid,
      new THREE.Vector3(...to),
    );
    return curve.getPoints(32);
  }, [from, to]);
  useFrame((state) => {
    const mat = lineRef.current?.material;
    if (mat) mat.dashOffset = -state.clock.elapsedTime * 0.6;
  });
  return (
    <Line
      ref={lineRef as never}
      points={points}
      color={color}
      lineWidth={1.4}
      dashed
      dashSize={0.3}
      gapSize={0.2}
      transparent
      opacity={0.8}
    />
  );
}

export default function UniverseScene({
  selectedRef,
  tier,
  pointerFine,
}: {
  selectedRef: NumRef;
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
    <Stage tier={tier} cameraPosition={[0, 5.5, 11]} fov={50}>
      <Suspense fallback={null}>
        <World selRef={selectedRef} pointer={pointer} tier={tier} />
      </Suspense>
    </Stage>
  );
}
