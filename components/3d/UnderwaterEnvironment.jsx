'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function UnderwaterEnvironment({ lightMode = 'BIOLUMINESCENT' }) {
  const mainLightRef = useRef();
  const spotLightRef = useRef();
  const godRaysRef = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (mainLightRef.current) {
      // Subtle pulse to simulate moving surface caustics
      mainLightRef.current.intensity = 3.0 + Math.sin(time * 2.2) * 0.5;
    }
    if (spotLightRef.current) {
      spotLightRef.current.position.x = Math.sin(time * 0.8) * 1.5;
      spotLightRef.current.intensity = 5.5 + Math.cos(time * 1.8) * 0.8;
    }
    if (godRaysRef.current) {
      godRaysRef.current.rotation.y = time * 0.05;
      godRaysRef.current.material.opacity = 0.18 + Math.sin(time * 1.5) * 0.05;
    }
  });

  // Dynamic light & fog profiles based on selection
  const envConfig = {
    BIOLUMINESCENT: {
      fogColor: '#020813',
      ambientColor: '#071328',
      ambientIntensity: 0.7,
      causticColor: '#80f3ff',
      pointColor1: '#00f2fe',
      pointColor2: '#00e5ff',
      godRayColor: '#00f2fe',
      fogNear: 5,
      fogFar: 34,
    },
    DAYLIGHT: {
      fogColor: '#072448',
      ambientColor: '#0b3c5d',
      ambientIntensity: 1.3,
      causticColor: '#e0f7fa',
      pointColor1: '#4facfe',
      pointColor2: '#00f2fe',
      godRayColor: '#e0f7fa',
      fogNear: 10,
      fogFar: 48,
    },
    THERMAL: {
      fogColor: '#120208',
      ambientColor: '#2b0714',
      ambientIntensity: 0.9,
      causticColor: '#ff4081',
      pointColor1: '#ff0055',
      pointColor2: '#ff9100',
      godRayColor: '#ff4081',
      fogNear: 5,
      fogFar: 30,
    },
  };

  const config = envConfig[lightMode] || envConfig.BIOLUMINESCENT;

  return (
    <group>
      {/* Underwater Volumetric Fog */}
      <fog attach="fog" args={[config.fogColor, config.fogNear, config.fogFar]} />

      {/* Dark Ambient Light */}
      <ambientLight color={config.ambientColor} intensity={config.ambientIntensity} />

      {/* Surface Caustic Directional Light */}
      <directionalLight
        ref={mainLightRef}
        position={[3, 16, 5]}
        color={config.causticColor}
        intensity={3.2}
      />

      {/* Volumetric Top-Down Spotlight (Oceanic God Rays Focus) */}
      <spotLight
        ref={spotLightRef}
        position={[0, 14, 2]}
        target-position={[0, 0, 0]}
        angle={0.65}
        penumbra={0.85}
        intensity={6.0}
        color={config.godRayColor}
        distance={25}
      />

      {/* Secondary Rim Fill Light */}
      <directionalLight
        position={[-6, -10, -5]}
        color="#002244"
        intensity={1.2}
      />

      {/* Bioluminescent Cyan Point Lights near the fish */}
      <pointLight
        position={[0, 2.5, 2.5]}
        color={config.pointColor1}
        intensity={5.0}
        distance={16}
        decay={2}
      />
      <pointLight
        position={[2.5, -1.5, -2]}
        color={config.pointColor2}
        intensity={4.0}
        distance={14}
        decay={2}
      />
      <pointLight
        position={[-3.5, 0.5, 1]}
        color="#38ef7d"
        intensity={2.5}
        distance={12}
        decay={2}
      />

      {/* Volumetric God-Ray Light Cone Mesh Projection */}
      <mesh ref={godRaysRef} position={[0, 7, 0]} rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[6, 14, 32, 1, true]} />
        <meshBasicMaterial
          color={config.godRayColor}
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
