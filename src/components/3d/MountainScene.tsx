"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* Deterministic seeded value noise (no Math.random — stable renders)  */
/* ------------------------------------------------------------------ */

/** Integer-coordinate hash -> [0, 1). Deterministic for a given seed. */
function hash2D(ix: number, iy: number, seed: number): number {
  let h = (ix * 374761393 + iy * 668265263 + seed * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/** Smoothstep fade curve for interpolation. */
function fade(t: number): number {
  return t * t * (3 - 2 * t);
}

/** 2D value noise -> [0, 1). */
function valueNoise2D(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;

  const a = hash2D(ix, iy, seed);
  const b = hash2D(ix + 1, iy, seed);
  const c = hash2D(ix, iy + 1, seed);
  const d = hash2D(ix + 1, iy + 1, seed);

  const ux = fade(fx);
  const uy = fade(fy);

  return THREE.MathUtils.lerp(
    THREE.MathUtils.lerp(a, b, ux),
    THREE.MathUtils.lerp(c, d, ux),
    uy
  );
}

/** Fractal Brownian motion (4 octaves) -> roughly [0, 1). */
function fbm(x: number, y: number, seed: number, octaves = 4): number {
  let value = 0;
  let amplitude = 0.5;
  let frequency = 1;
  for (let i = 0; i < octaves; i++) {
    value += valueNoise2D(x * frequency, y * frequency, seed + i * 101) * amplitude;
    frequency *= 2;
    amplitude *= 0.5;
  }
  return value;
}

/* ------------------------------------------------------------------ */
/* Mountain ridge layer                                                */
/* ------------------------------------------------------------------ */

interface RidgeConfig {
  seed: number;
  color: string;
  position: [number, number, number];
  width: number;
  depth: number;
  amplitude: number;
  frequency: number;
  segmentsX: number;
  segmentsY: number;
}

/** Front ridge is nearest/darkest-violet; back ridges melt into the fog. */
const RIDGE_LAYERS: RidgeConfig[] = [
  {
    seed: 1013,
    color: "#2b2860",
    position: [0, -2.1, -4],
    width: 46,
    depth: 12,
    amplitude: 2.4,
    frequency: 0.16,
    segmentsX: 120,
    segmentsY: 24,
  },
  {
    seed: 2027,
    color: "#221f52",
    position: [0, -1.7, -9],
    width: 62,
    depth: 14,
    amplitude: 3.2,
    frequency: 0.13,
    segmentsX: 120,
    segmentsY: 24,
  },
  {
    seed: 3041,
    color: "#191542",
    position: [0, -1.3, -15],
    width: 82,
    depth: 16,
    amplitude: 4.2,
    frequency: 0.1,
    segmentsX: 110,
    segmentsY: 22,
  },
  {
    seed: 4057,
    color: "#110e33",
    position: [0, -0.9, -22],
    width: 104,
    depth: 18,
    amplitude: 5.2,
    frequency: 0.085,
    segmentsX: 100,
    segmentsY: 20,
  },
];

function MountainRidge({
  seed,
  color,
  position,
  width,
  depth,
  amplitude,
  frequency,
  segmentsX,
  segmentsY,
}: RidgeConfig) {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(width, depth, segmentsX, segmentsY);
    const pos = geo.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);

      // Rolling base + ridged detail for peaky silhouettes.
      const base = fbm(x * frequency, y * frequency, seed);
      const ridge =
        1 - Math.abs(2 * fbm(x * frequency * 0.5, y * frequency * 0.5, seed + 977) - 1);
      const shaped = base * 0.55 + ridge * ridge * 0.45;

      // Rise toward the far edge (local +y maps to world -z after rotation)
      // so each layer forms a crest instead of a wall at its near edge.
      const profile = fade(THREE.MathUtils.clamp(y / depth + 0.5, 0, 1));

      pos.setZ(i, shaped * amplitude * profile);
    }

    geo.computeVertexNormals();
    return geo;
  }, [seed, width, depth, amplitude, frequency, segmentsX, segmentsY]);

  return (
    <mesh geometry={geometry} position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <meshStandardMaterial color={color} flatShading roughness={0.95} metalness={0} />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* Moon with layered halo                                              */
/* ------------------------------------------------------------------ */

function Moon({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Core — emissive so it glows without depending on scene lights */}
      <mesh>
        <sphereGeometry args={[1.4, 32, 32]} />
        <meshStandardMaterial
          color="#f5f3ff"
          emissive="#c4b5fd"
          emissiveIntensity={1.6}
          roughness={1}
          fog={false}
        />
      </mesh>
      {/* Inner halo */}
      <mesh>
        <sphereGeometry args={[2.7, 32, 32]} />
        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.1}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          fog={false}
        />
      </mesh>
      {/* Outer halo — very faint, wide atmospheric glow */}
      <mesh>
        <sphereGeometry args={[4.6, 32, 32]} />
        <meshBasicMaterial
          color="#6d28d9"
          transparent
          opacity={0.05}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          fog={false}
        />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

const BASE_CAMERA_Y = 1.2; // must match the Canvas camera in SceneBackdrop
const DRIFT_AMPLITUDE = 0.15;
const DRIFT_PERIOD = 20; // seconds
const PARALLAX_X = 0.3;
const PARALLAX_Y = 0.18;

export interface MountainSceneProps {
  reducedMotion?: boolean;
}

export function MountainScene({ reducedMotion = false }: MountainSceneProps) {
  const mountainsRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    // Imperceptible vertical drift of the whole mountain group.
    if (mountainsRef.current) {
      mountainsRef.current.position.y =
        Math.sin((state.clock.elapsedTime * Math.PI * 2) / DRIFT_PERIOD) *
        DRIFT_AMPLITUDE;
    }

    // Gentle mouse parallax — frame-rate independent damping, slow follow.
    const targetX = state.pointer.x * PARALLAX_X;
    const targetY = BASE_CAMERA_Y + state.pointer.y * PARALLAX_Y;
    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      targetX,
      1.2,
      delta
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      targetY,
      1.2,
      delta
    );
    state.camera.lookAt(0, 0.8, -12);
  });

  return (
    <>
      {/* Sky: back ridges melt into the base color */}
      <fog attach="fog" args={["#050224", 10, 44]} />

      {/* Night sky */}
      <Stars
        radius={90}
        depth={50}
        count={2000}
        factor={3}
        saturation={0}
        fade
        speed={reducedMotion ? 0 : 0.4}
      />
      <Moon position={[-10, 6.5, -26]} />

      {/* Lighting — cool moonlight, dim violet ambience, cyan horizon glow */}
      <ambientLight intensity={0.4} color="#7c7aed" />
      <directionalLight position={[-8, 12, -10]} intensity={1.6} color="#a5b4fc" />
      <directionalLight position={[6, 4, 8]} intensity={0.3} color="#8b5cf6" />
      <pointLight
        position={[0, 0.4, -7]}
        color="#06b6d4"
        intensity={7}
        distance={22}
        decay={2}
      />

      {/* Layered ridges */}
      <group ref={mountainsRef}>
        {RIDGE_LAYERS.map((layer) => (
          <MountainRidge key={layer.seed} {...layer} />
        ))}
      </group>
    </>
  );
}
