"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import CarModel from "../CarReveal/CarModel";

export default function ConfiguratorCanvas() {
  return (
    <Canvas shadows dpr={[1, 1.8]} camera={{ position: [4.5, 1.5, 4.5], fov: 34 }}>
      <color attach="background" args={["#0A0A0D"]} />
      <ambientLight intensity={0.2} />
      <directionalLight position={[4, 6, 3]} intensity={0.7} castShadow />

      <Suspense fallback={null}>
        <CarModel />
        <Environment preset="city" />
      </Suspense>

      <ContactShadows position={[0, -0.02, 0]} opacity={0.5} scale={12} blur={2.2} far={4} />
      <OrbitControls
        enablePan={false}
        minDistance={3.5}
        maxDistance={9}
        maxPolarAngle={Math.PI / 2.1}
      />
    </Canvas>
  );
}
