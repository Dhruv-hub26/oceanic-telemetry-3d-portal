'use client';

import React, { Suspense, useState, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import TunaModel from './TunaModel';
import UnderwaterEnvironment from './UnderwaterEnvironment';
import BubbleParticles from './BubbleParticles';
import CameraController from './CameraController';

export default function OceanCanvas({
  cameraMode = 'ORBIT',
  lightMode = 'BIOLUMINESCENT',
  isWireframe = false,
  isTurbo = false,
  onModelHover,
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth) * 2 - 1;
    const y = -(clientY / innerHeight) * 2 + 1;
    setMousePos({ x, y });
  }, []);

  return (
    <div
      className="w-full h-full relative cursor-grab active:cursor-grabbing select-none"
      onMouseMove={handleMouseMove}
    >
      <Canvas
        camera={{ position: [0, 1.0, 7.0], fov: 45, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        {/* Underwater Lighting & Fog Environment */}
        <UnderwaterEnvironment lightMode={lightMode} />

        {/* Micro-Bubbles & Bioluminescent Particles */}
        <BubbleParticles count={500} />

        {/* Camera Controllers */}
        <CameraController cameraMode={cameraMode} />

        {/* 3D Swimming Tuna Model */}
        <Suspense fallback={null}>
          <TunaModel
            isWireframe={isWireframe}
            isTurbo={isTurbo}
            mousePos={mousePos}
            onPointerOver={() => onModelHover?.(true)}
            onPointerOut={() => onModelHover?.(false)}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
