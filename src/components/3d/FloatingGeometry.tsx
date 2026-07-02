"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

function FloatingTorus({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1} floatingRange={[-0.3, 0.3]}>
      <mesh ref={meshRef} position={position}>
        <torusGeometry args={[0.8, 0.25, 16, 32]} />
        <MeshDistortMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.8}
          distort={0.2}
          speed={2}
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  );
}

function FloatingIcosahedron({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8} floatingRange={[-0.2, 0.2]}>
      <mesh ref={meshRef} position={position}>
        <icosahedronGeometry args={[0.6, 1]} />
        <MeshDistortMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={0.2}
          roughness={0.3}
          metalness={0.9}
          distort={0.15}
          speed={1.5}
          transparent
          opacity={0.6}
          wireframe
        />
      </mesh>
    </Float>
  );
}

function FloatingOctahedron({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.25;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
  });

  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={1.2} floatingRange={[-0.4, 0.4]}>
      <mesh ref={meshRef} position={position}>
        <octahedronGeometry args={[0.5, 0]} />
        <MeshDistortMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.25}
          roughness={0.1}
          metalness={0.95}
          distort={0.1}
          speed={2}
          transparent
          opacity={0.5}
        />
      </mesh>
    </Float>
  );
}

function GlassSphere({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh position={position}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={0.95}
          roughness={0.05}
          thickness={0.5}
          ior={1.5}
          transparent
          opacity={0.3}
        />
      </mesh>
    </Float>
  );
}

export function FloatingGeometry() {
  return (
    <group>
      <FloatingTorus position={[-3, 1, -2]} />
      <FloatingIcosahedron position={[3, -0.5, -3]} />
      <FloatingOctahedron position={[2, 2, -4]} />
      <GlassSphere position={[-2, -1.5, -2.5]} />

      {/* Ambient and dynamic lighting */}
      <ambientLight intensity={0.1} />
      <pointLight position={[5, 5, 5]} color="#8b5cf6" intensity={0.8} distance={15} />
      <pointLight position={[-5, -3, 3]} color="#06b6d4" intensity={0.5} distance={12} />
      <pointLight position={[0, 3, -5]} color="#a855f7" intensity={0.3} distance={10} />
    </group>
  );
}
