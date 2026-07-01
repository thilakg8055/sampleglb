"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useCarStore } from "@/store/useCarStore";

const MODEL_PATH = "/models/car.glb";

// This model's long axis and forward direction were determined by
// inspecting its bounding box (see auto-fit logic below). If the car
// turns out to be facing backwards relative to the camera rig (front
// view showing the rear), flip this to true — it just adds a 180°
// turn after auto-fit.
const FACE_FLIP = false;

// Target overall length (Z axis, in scene units) after normalization.
// Tuned to match the CAMERA_STAGES distances in CameraRig.tsx.
const TARGET_LENGTH = 4.4;

export default function CarModel() {
  const group = useRef<THREE.Group>(null);
  const gltf = useGLTF(MODEL_PATH);
  const activeColor = useCarStore((s) => s.activeColor);
  const lightsOn = useCarStore((s) => s.lightsOn);

  // Clone the scene once so multiple <CarModel /> instances (Hero canvas +
  // Configurator canvas) don't fight over the same object graph.
  const scene = useMemo(() => gltf.scene.clone(true), [gltf.scene]);

  // Auto-fit: compute bounding box, recenter, sit on ground, scale to a
  // consistent target length regardless of the source file's own units.
  const { innerOffset, innerScale, headlightZ, halfWidth, headlightY } =
    useMemo(() => {
      const box = new THREE.Box3().setFromObject(scene);
      const size = new THREE.Vector3();
      box.getSize(size);
      const center = new THREE.Vector3();
      box.getCenter(center);

      // Align the longer of X/Z as the "length" axis pointing along Z.
      const needsRotation = size.x > size.z;
      const length = needsRotation ? size.x : size.z;
      const scale = TARGET_LENGTH / Math.max(length, 0.0001);

      return {
        innerOffset: new THREE.Vector3(-center.x, -box.min.y, -center.z),
        innerScale: scale,
        headlightZ: (size.z / 2) * scale,
        halfWidth: (size.x / 2) * scale * 0.6,
        headlightY: (size.y / 2) * scale * 0.55,
      };
    }, [scene]);

  // Recolor the body paint material to match the configurator selection.
  useEffect(() => {
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        const mat = obj.material as THREE.MeshStandardMaterial | THREE.MeshStandardMaterial[];
        const mats = Array.isArray(mat) ? mat : [mat];
        mats.forEach((m) => {
          if (m?.name === "paint") {
            m.color.set(activeColor.hex);
          }
        });
      }
    });
  }, [scene, activeColor]);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.02;
  });

  return (
    <group ref={group}>
      <group rotation={[0, FACE_FLIP ? Math.PI : 0, 0]}>
        <primitive
          object={scene}
          position={innerOffset.toArray()}
          scale={innerScale}
        />
      </group>

      {/* Synthetic headlights — this source model has no separate
          headlight geometry/material to target, so two spotlights placed
          at the front bounding-box plane stand in for the ignition beam. */}
      {lightsOn &&
        [-halfWidth, halfWidth].map((x) => (
          <spotLight
            key={x}
            position={[x, headlightY, headlightZ]}
            target-position={[x, 0, headlightZ + 6]}
            angle={0.35}
            penumbra={0.6}
            intensity={12}
            color="#F2A65A"
            distance={9}
          />
        ))}
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
