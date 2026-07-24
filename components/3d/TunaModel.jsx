'use client';

import React, { useRef, useEffect } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function TunaModel({
  isWireframe = false,
  isTurbo = false,
  mousePos = { x: 0, y: 0 },
  onPointerOver,
  onPointerOut,
}) {
  const groupRef = useRef();
  const modelRef = useRef();
  const { scene, animations } = useGLTF('/tuna_fish.glb');
  const { actions } = useAnimations(animations, groupRef);

  // Play embedded GLB animation clip if available
  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const firstActionKey = Object.keys(actions)[0];
      const action = actions[firstActionKey];
      if (action) {
        action.reset().fadeIn(0.5).play();
        action.timeScale = isTurbo ? 1.8 : 1.0;
      }
    }
  }, [actions, isTurbo]);

  // Material Wireframe/Scan Shader override effect
  useEffect(() => {
    if (!scene) return;
    scene.traverse((child) => {
      if (child.isMesh) {
        if (isWireframe) {
          child.material = new THREE.MeshStandardMaterial({
            wireframe: true,
            color: 0x00f2fe,
            emissive: 0x00e5ff,
            emissiveIntensity: 0.8,
            roughness: 0.2,
          });
        } else {
          // Restore or apply hydrodynamic shine
          child.material.roughness = 0.25;
          child.material.metalness = 0.65;
          child.material.needsUpdate = true;
        }
      }
    });
  }, [scene, isWireframe]);

  // Procedural Hydrodynamic Swimming Physics Engine
  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const time = state.clock.elapsedTime;
    const speedMultiplier = isTurbo ? 2.4 : 1.0;
    const swimFreq = 3.2 * speedMultiplier;

    // 1. Procedural Vertical Floating (Heave)
    const floatY = Math.sin(time * 0.9) * 0.22;
    groupRef.current.position.y = floatY;

    // 2. Forward/Backward Hydrodynamic Surge
    const surgeZ = Math.cos(time * 1.2) * 0.15;
    groupRef.current.position.z = surgeZ;

    // 3. Lateral Tail & Yaw Undulation (Fish Swimming Math)
    const yawAngle = Math.sin(time * swimFreq) * 0.08 * speedMultiplier;
    const rollAngle = Math.cos(time * swimFreq * 0.8) * 0.05 * speedMultiplier;
    const pitchAngle = Math.sin(time * 0.7) * 0.04;

    // 4. Mouse Follow Head Rotation Lerp
    const targetMouseYaw = mousePos.x * 0.35;
    const targetMousePitch = -mousePos.y * 0.25;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      yawAngle + targetMouseYaw,
      0.08
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      rollAngle,
      0.08
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pitchAngle + targetMousePitch,
      0.08
    );

    // 5. Apply subtle spine wiggle if model bones exist or mesh sway
    if (modelRef.current) {
      modelRef.current.rotation.y = Math.sin(time * swimFreq * 1.2) * 0.04;
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      position={[0, 0, 0]}
      scale={[1.6, 1.6, 1.6]}
    >
      <primitive ref={modelRef} object={scene} />
    </group>
  );
}

useGLTF.preload('/tuna_fish.glb');
