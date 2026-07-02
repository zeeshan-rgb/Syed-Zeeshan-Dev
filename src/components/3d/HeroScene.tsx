"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import { FloatingGeometry } from "./FloatingGeometry";
import { ParticleField } from "./ParticleField";

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ pointerEvents: "none" }}
      >
        <Suspense fallback={null}>
          <FloatingGeometry />
          <ParticleField count={1500} />
          <fog attach="fog" args={["#030014", 5, 18]} />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
