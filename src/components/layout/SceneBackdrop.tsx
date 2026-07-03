"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import { MountainScene } from "@/components/3d/MountainScene";

/**
 * Fixed full-viewport 3D mountain backdrop that sits behind all page content
 * (z -10). Pointer events pass through; the Canvas listens on document.body
 * so the scene's mouse parallax still works.
 */
export function SceneBackdrop() {
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
      {mounted ? (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 1.2, 8], fov: 55 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => gl.setClearColor("#030014", 1)}
          eventSource={document.body}
          eventPrefix="client"
        >
          <Suspense fallback={null}>
            <MountainScene reducedMotion={reducedMotion} />
            <Preload all />
          </Suspense>
        </Canvas>
      ) : (
        /* Static gradient fallback pre-mount — avoids hydration mismatch */
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 30% 20%, rgba(139, 92, 246, 0.12) 0%, transparent 55%), radial-gradient(ellipse 70% 50% at 70% 85%, rgba(6, 182, 212, 0.06) 0%, transparent 60%), #030014",
          }}
        />
      )}

      {/* Readability overlays (siblings above the canvas) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, transparent 55%, rgba(3, 0, 20, 0.25) 80%, rgba(3, 0, 20, 0.55) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 90% at 50% 45%, transparent 65%, rgba(3, 0, 20, 0.35) 100%)",
        }}
      />
    </div>
  );
}
