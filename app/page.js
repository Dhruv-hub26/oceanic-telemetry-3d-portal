'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import OceanHUD from '@/components/ui/OceanHUD';
import DepthInfoSection from '@/components/ui/DepthInfoSection';
import SonarLoader from '@/components/SonarLoader';
import { Anchor, Activity, Waves } from 'lucide-react';

// Dynamically import Three.js Canvas to prevent SSR hydration mismatches
const OceanCanvas = dynamic(() => import('@/components/3d/OceanCanvas'), {
  ssr: false,
  loading: () => <SonarLoader progress={45} />,
});

export default function Home() {
  const [cameraMode, setCameraMode] = useState('ORBIT'); // ORBIT, CINEMATIC, TUNNEL
  const [lightMode, setLightMode] = useState('BIOLUMINESCENT'); // BIOLUMINESCENT, DAYLIGHT, THERMAL
  const [isWireframe, setIsWireframe] = useState(false);
  const [isTurbo, setIsTurbo] = useState(false);
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [isModelHovered, setIsModelHovered] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(15);

  // Simulated progressive load for smooth user experience
  useEffect(() => {
    const timer1 = setTimeout(() => setLoadProgress(55), 400);
    const timer2 = setTimeout(() => setLoadProgress(88), 900);
    const timer3 = setTimeout(() => {
      setLoadProgress(100);
      setIsLoading(false);
    }, 1400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const handleResetView = () => {
    setCameraMode('ORBIT');
    setLightMode('BIOLUMINESCENT');
    setIsWireframe(false);
    setIsTurbo(false);
  };

  return (
    <main className="relative min-h-screen bg-[#020813] text-[#e2f1ff] overflow-x-hidden selection:bg-[#00f2fe] selection:text-[#020813]">
      {/* Fallback Sonar Loader */}
      {isLoading && <SonarLoader progress={loadProgress} />}

      {/* Hero 3D Viewport Container (100vh height) */}
      <section className="relative w-full h-screen overflow-hidden">
        {/* Background Deep Ocean Caustic Lighting Overlay */}
        <div className="absolute inset-0 caustics-overlay z-10 pointer-events-none" />
        {/* Subtle Dark Radial Vignette Overlay */}
        <div className="absolute inset-0 pointer-events-none z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(2,8,19,0.85)_100%)]" />

        {/* Dynamic 3D Canvas */}
        <OceanCanvas
          cameraMode={cameraMode}
          lightMode={lightMode}
          isWireframe={isWireframe}
          isTurbo={isTurbo}
          onModelHover={setIsModelHovered}
        />

        {/* Glassmorphic Overlay HUD */}
        <OceanHUD
          cameraMode={cameraMode}
          setCameraMode={setCameraMode}
          lightMode={lightMode}
          setLightMode={setLightMode}
          isWireframe={isWireframe}
          setIsWireframe={setIsWireframe}
          isTurbo={isTurbo}
          setIsTurbo={setIsTurbo}
          isAudioEnabled={isAudioEnabled}
          setIsAudioEnabled={setIsAudioEnabled}
          onResetView={handleResetView}
        />
      </section>

      {/* Detailed Oceanography & Telemetry Section */}
      <div id="telemetry-dashboard" className="relative z-30 bg-gradient-to-b from-[#020813] via-[#071328] to-[#020813] pt-8">
        <DepthInfoSection />
      </div>

      {/* Footer */}
      <footer className="w-full border-t border-slate-800/80 bg-[#020813] py-8 px-6 text-center text-xs font-mono text-slate-500 flex flex-col sm:flex-row justify-between items-center max-w-7xl mx-auto gap-4 z-30 relative">
        <div className="flex items-center gap-2">
          <Waves className="w-4 h-4 text-[#00f2fe]" />
          <span>OCEANIC TELEMETRY // DEEP SEA EXPLORER</span>
        </div>
        <div>
          <span>PACIFIC BLUEFIN & YELLOWFIN TUNA 3D SIMULATION</span>
        </div>
        <div className="flex items-center gap-1 text-[#00f2fe]/70">
          <Activity className="w-3.5 h-3.5 animate-pulse" />
          <span>60 FPS HYDRODYNAMICS</span>
        </div>
      </footer>
    </main>
  );
}
