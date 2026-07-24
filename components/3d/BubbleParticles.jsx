'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function BubbleParticles({ count = 800 }) {
  const bubblesRef = useRef();
  const planktonRef = useRef();

  // Micro-Bubbles attributes
  const [bubblePositions, bubbleSpeeds] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;

      speeds[i] = Math.random() * 0.9 + 0.35;
    }
    return [positions, speeds];
  }, [count]);

  // Bioluminescent Plankton Motes around the tuna
  const planktonPositions = useMemo(() => {
    const pos = new Float32Array(350 * 3);
    for (let i = 0; i < 350; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 32;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 32;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    if (bubblesRef.current) {
      const positions = bubblesRef.current.geometry.attributes.position.array;
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += delta * bubbleSpeeds[i];
        positions[i * 3] += Math.sin(time * 1.8 + i) * 0.008;

        if (positions[i * 3 + 1] > 16) {
          positions[i * 3 + 1] = -14;
          positions[i * 3] = (Math.random() - 0.5) * 40;
        }
      }
      bubblesRef.current.geometry.attributes.position.needsUpdate = true;
    }

    if (planktonRef.current) {
      planktonRef.current.rotation.y = time * 0.03;
      planktonRef.current.rotation.x = Math.sin(time * 0.02) * 0.08;
    }
  });

  return (
    <group>
      {/* Dense Micro-Bubbles */}
      <points ref={bubblesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[bubblePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.14}
          color="#00f2fe"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Bioluminescent Glowing Plankton Cloud */}
      <points ref={planktonRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[planktonPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.25}
          color="#00e5ff"
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
