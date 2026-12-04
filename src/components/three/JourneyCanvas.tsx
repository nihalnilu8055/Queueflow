import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { MotionTier } from "@/hooks/use-motion-tier";
import { Stage } from "./Stage";
import { BRAND, makeRadialGlowTexture } from "./screen-texture";
import { makeJourneyScreens, makeNotifyTexture, makeQrPanelTexture } from "./journey-texture";

type ProgressRef = MutableRefObject<number>;

/** Continuous phase 0..1 — scroll progress on desktop, else derived from the active step. */
function phaseOf(progressRef: ProgressRef, step: number) {
  return progressRef.current > 0.001 ? progressRef.current : step / 6;
}

function JourneyPhone({ progressRef, step }: { progressRef: ProgressRef; step: number }) {
  const group = useRef<THREE.Group>(null);
  const screenMat = useRef<THREE.MeshBasicMaterial>(null);
  const screens = useMemo(() => makeJourneyScreens(), []);
  const shake = useRef(0);

  useEffect(() => {
    if (screenMat.current) {
      screenMat.current.map = screens[step] ?? screens[0]!;
      screenMat.current.needsUpdate = true;
    }
    if (step === 5) shake.current = 1; // buzz when the turn is called
  }, [step, screens]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const p = phaseOf(progressRef, step);
    const k = 1 - Math.pow(0.002, delta);
    // Turn from angled-toward-QR at the start to facing the viewer by mid-journey.
    const targetY = THREE.MathUtils.lerp(0.5, -0.12, Math.min(1, p * 1.5));
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetY, k);
    if (shake.current > 0) {
      shake.current = Math.max(0, shake.current - delta * 2.2);
      g.rotation.z = Math.sin(state.clock.elapsedTime * 42) * 0.035 * shake.current;
    } else {
      g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, 0, k);
    }
  });

  return (
    <group ref={group}>
      <RoundedBox args={[2.15, 4.4, 0.24]} radius={0.22} smoothness={5}>
        <meshStandardMaterial color="#0b2138" metalness={0.82} roughness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0, 0.126]}>
        <planeGeometry args={[1.9, 4.08]} />
        <meshBasicMaterial ref={screenMat} map={screens[0]!} toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.86, 0.132]}>
        <boxGeometry args={[0.5, 0.12, 0.04]} />
        <meshStandardMaterial color="#05101d" metalness={0.4} roughness={0.6} />
      </mesh>
      <mesh position={[1.1, 0.55, 0]}>
        <boxGeometry args={[0.05, 0.55, 0.12]} />
        <meshStandardMaterial color="#0a1c30" metalness={0.7} roughness={0.4} />
      </mesh>
    </group>
  );
}

function QrPanel({ step }: { step: number }) {
  const tex = useMemo(() => makeQrPanelTexture(), []);
  const grp = useRef<THREE.Group>(null);
  const scan = useRef<THREE.Mesh>(null);
  const visible = step <= 1;
  useFrame((state, delta) => {
    const g = grp.current;
    if (!g) return;
    const k = 1 - Math.pow(0.004, delta);
    const target = visible ? 1 : 0.0001;
    const s = THREE.MathUtils.lerp(g.scale.x, target, k);
    g.scale.setScalar(s);
    if (scan.current) {
      scan.current.visible = step === 1;
      scan.current.position.y = Math.sin(state.clock.elapsedTime * 2.2) * 0.55;
    }
  });
  return (
    <group ref={grp} position={[-1.85, 0.3, 0.9]} rotation={[0, 0.45, 0]} scale={0.0001}>
      <mesh>
        <planeGeometry args={[1.45, 1.45]} />
        <meshBasicMaterial map={tex} toneMapped={false} transparent />
      </mesh>
      <mesh ref={scan} position={[0, 0, 0.03]}>
        <planeGeometry args={[1.5, 0.05]} />
        <meshBasicMaterial
          color={BRAND.cyan}
          toneMapped={false}
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function NotifyCard({ step }: { step: number }) {
  const tex = useMemo(() => makeNotifyTexture(), []);
  const grp = useRef<THREE.Group>(null);
  const show = step === 5;
  useFrame((_, delta) => {
    const g = grp.current;
    if (!g) return;
    const k = 1 - Math.pow(0.003, delta);
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, show ? 1 : 0.0001, k));
    g.position.y = THREE.MathUtils.lerp(g.position.y, show ? 1.65 : 2.15, k);
  });
  return (
    <group ref={grp} position={[1.5, 2.15, 0.7]} rotation={[0, -0.3, 0.05]} scale={0.0001}>
      <RoundedBox args={[2, 0.72, 0.08]} radius={0.12} smoothness={4}>
        <meshStandardMaterial color="#0a2135" metalness={0.4} roughness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={[2, 0.72]} />
        <meshBasicMaterial map={tex} toneMapped={false} transparent />
      </mesh>
    </group>
  );
}

function Dust({ count = 90 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3] = (Math.random() - 0.5) * 9;
      a[i * 3 + 1] = (Math.random() - 0.5) * 9;
      a[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1;
    }
    return a;
  }, [count]);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.03;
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
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  );
}

function CameraRig({ progressRef, step }: { progressRef: ProgressRef; step: number }) {
  const { camera } = useThree();
  useFrame((_, delta) => {
    const p = phaseOf(progressRef, step);
    const k = 1 - Math.pow(0.01, delta);
    // Gentle dolly-in through the middle of the story, easing back out at the end.
    const targetZ = 7 - Math.sin(p * Math.PI) * 0.8;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, k);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, p * 0.4 - 0.2, k);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Glow() {
  const tex = useMemo(() => makeRadialGlowTexture(), []);
  return (
    <mesh position={[0.2, -0.1, -1.6]}>
      <planeGeometry args={[11, 13]} />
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

export default function JourneyCanvas({
  progressRef,
  step,
  tier,
}: {
  progressRef: ProgressRef;
  step: number;
  tier: MotionTier;
}) {
  return (
    <Stage tier={tier} cameraPosition={[0, 0, 7]} fov={40}>
      <Suspense fallback={null}>
        <Glow />
        {tier === "full" && <Dust />}
        <CameraRig progressRef={progressRef} step={step} />
        <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.45}>
          <JourneyPhone progressRef={progressRef} step={step} />
        </Float>
        <QrPanel step={step} />
        <NotifyCard step={step} />
      </Suspense>
    </Stage>
  );
}
