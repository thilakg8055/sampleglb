"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import CarModel from "./CarModel";
import CameraRig from "./CameraRig";

export default function CarCanvas() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.8]}
      camera={{ position: [0, 1.2, 7.5], fov: 32 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={["#0A0A0D"]} />
      <fog attach="fog" args={["#0A0A0D", 8, 22]} />

      <ambientLight intensity={0.12} />
      <directionalLight
        position={[4, 6, 3]}
        intensity={0.6}
        color="#C7CBD1"
        castShadow
      />
      <pointLight position={[-4, 2, -3]} intensity={0.3} color="#7FE7D9" />

      {/* useGLTF and Environment both suspend while their assets load —
          without this boundary the canvas renders nothing until every
          async asset resolves, which is why the scene was blank before. */}
      <Suspense fallback={null}>
        <CarModel />
        <Environment preset="night" />
      </Suspense>

      <CameraRig />

      <ContactShadows
        position={[0, -0.02, 0]}
        opacity={0.55}
        scale={12}
        blur={2.4}
        far={4}
      />
    </Canvas>
  );
}
