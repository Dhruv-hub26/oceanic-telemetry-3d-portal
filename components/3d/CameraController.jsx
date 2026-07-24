'use client';

import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export default function CameraController({ cameraMode = 'ORBIT' }) {
  const controlsRef = useRef();
  const { camera } = useThree();

  useFrame((state, delta) => {
    if (cameraMode === 'CINEMATIC') {
      // Slow cinematic circular tracking around the tuna
      const radius = 6.2;
      const speed = state.clock.elapsedTime * 0.25;
      const targetX = Math.sin(speed) * radius;
      const targetZ = Math.cos(speed) * radius;
      const targetY = 1.2 + Math.sin(state.clock.elapsedTime * 0.5) * 0.6;

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.04);
      camera.lookAt(0, 0, 0);
    } else if (cameraMode === 'TUNNEL') {
      // Tunnel perspective framing looking straight down the deep oceanic corridor
      const targetPos = new THREE.Vector3(0, 0.4, 7.8);
      camera.position.lerp(targetPos, 0.05);
      camera.lookAt(0, -0.2, 0);
    }
  });

  return (
    <>
      {cameraMode === 'ORBIT' && (
        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.05}
          minDistance={3.2}
          maxDistance={15}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 6}
        />
      )}
    </>
  );
}
