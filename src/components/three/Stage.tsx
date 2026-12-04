import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { MotionTier } from "@/hooks/use-motion-tier";
import { BRAND } from "./screen-texture";

interface StageProps {
  tier: MotionTier;
  children: ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  /** Base render mode while on-screen. Default "always". */
  frameloop?: "always" | "demand";
}

/**
 * Shared SSR-safe R3F canvas shell: transparent background, tier-aware pixel ratio,
 * and a consistent three-point brand lighting rig reused across every 3D scene.
 *
 * Perf: an IntersectionObserver pauses the render loop (frameloop "never") whenever
 * the scene scrolls out of view, so off-screen canvases cost nothing. A small root
 * margin resumes them just before they re-enter. Delta-based lerps snap cleanly on
 * resume and elapsed-time animations simply continue, so there is no visible jump.
 */
export function Stage({
  tier,
  children,
  cameraPosition = [0, 0, 7],
  fov = 38,
  frameloop = "always",
}: StageProps) {
  const lite = tier === "lite";
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? true), {
      rootMargin: "20% 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} style={{ width: "100%", height: "100%" }}>
      <Canvas
        dpr={lite ? [1, 1.4] : [1, 2]}
        frameloop={inView ? frameloop : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: cameraPosition, fov }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 7, 6]} intensity={2.4} />
        <directionalLight position={[-4, 2, 3]} intensity={0.7} color={BRAND.cyan} />
        <pointLight
          position={[-4, -1.5, 3]}
          color={BRAND.cyan}
          intensity={lite ? 60 : 130}
          distance={18}
          decay={2}
        />
        <pointLight
          position={[3.5, 4, -4]}
          color={BRAND.electric}
          intensity={lite ? 45 : 95}
          distance={20}
          decay={2}
        />
        {children}
      </Canvas>
    </div>
  );
}
