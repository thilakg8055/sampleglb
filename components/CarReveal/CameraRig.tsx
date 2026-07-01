"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useCarStore } from "@/store/useCarStore";

type Keyframe = {
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
};

export const CAMERA_STAGES: Keyframe[] = [
  { label: "FRONT VIEW", position: new THREE.Vector3(0, 1.2, 7.5), target: new THREE.Vector3(0, 0.7, 0) },
  { label: "45°", position: new THREE.Vector3(4.6, 1.5, 4.6), target: new THREE.Vector3(0, 0.6, 0) },
  { label: "SIDE PROFILE", position: new THREE.Vector3(7.2, 1.1, 0), target: new THREE.Vector3(0, 0.55, 0) },
  { label: "REAR", position: new THREE.Vector3(0, 1.2, -7.2), target: new THREE.Vector3(0, 0.7, 0) },
  { label: "TOP DOWN", position: new THREE.Vector3(0.2, 7.5, 0.4), target: new THREE.Vector3(0, 0.3, 0) },
  { label: "INTERIOR", position: new THREE.Vector3(0.7, 1.25, 0.6), target: new THREE.Vector3(0, 1, -0.6) },
  { label: "ENGINE", position: new THREE.Vector3(0, 1.0, 3.3), target: new THREE.Vector3(0, 0.5, 2.4) },
];

function lerpVec3(a: THREE.Vector3, b: THREE.Vector3, t: number, out: THREE.Vector3) {
  out.set(
    THREE.MathUtils.lerp(a.x, b.x, t),
    THREE.MathUtils.lerp(a.y, b.y, t),
    THREE.MathUtils.lerp(a.z, b.z, t)
  );
  return out;
}

export default function CameraRig() {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());
  const currentLook = useRef(new THREE.Vector3(0, 0.7, 0));

  useFrame((_, delta) => {
    const progress = useCarStore.getState().scrollProgress;
    const stageCount = CAMERA_STAGES.length - 1;
    const scaled = progress * stageCount;
    const index = Math.min(Math.floor(scaled), stageCount - 1);
    const t = scaled - index;

    const from = CAMERA_STAGES[index];
    const to = CAMERA_STAGES[Math.min(index + 1, stageCount)];

    lerpVec3(from.position, to.position, t, targetPos.current);
    lerpVec3(from.target, to.target, t, targetLook.current);

    // Cinematic damping so motion trails the scroll slightly instead of
    // snapping directly to the scrub position.
    const damp = 1 - Math.pow(0.001, delta);
    camera.position.lerp(targetPos.current, damp);
    currentLook.current.lerp(targetLook.current, damp);
    camera.lookAt(currentLook.current);
  });

  return null;
}
