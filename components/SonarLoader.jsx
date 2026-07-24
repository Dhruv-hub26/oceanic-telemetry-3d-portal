'use client';

import React from 'react';
import { Compass, Waves, ShieldAlert, Cpu } from 'lucide-react';

export default function SonarLoader({ progress = 0 }) {
  const displayProgress = Math.min(100, Math.max(5, Math.round(progress)));

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020813] text-[#00f2fe] select-none font-mono">
      {/* Background Deep Sea Caustic Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,242,254,0.08)_0%,transparent_70%)] pointer-events-none" />

      {/* Sonar Radar Container */}
      <div className="relative flex flex-col items-center">
        {/* Radar Ring Graphic */}
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-[#00f2fe]/30 flex items-center justify-center shadow-[0_0_50px_rgba(0,242,254,0.15)] bg-[#071328]/40 backdrop-blur-md">
          {/* Inner Rings */}
          <div className="absolute w-3/4 h-3/4 rounded-full border border-[#00f2fe]/20" />
          <div className="absolute w-1/2 h-1/2 rounded-full border border-[#00f2fe]/25" />
          <div className="absolute w-1/4 h-1/4 rounded-full border border-[#00f2fe]/30" />

          {/* Crosshairs */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-[1px] bg-[#00f2fe]/20" />
            <div className="h-full w-[1px] bg-[#00f2fe]/20 absolute" />
          </div>

          {/* Rotating Sonar Radar Sweep */}
          <div className="absolute inset-0 rounded-full overflow-hidden">
            <div className="w-full h-full sonar-radar-line" />
          </div>

          {/* Simulated Target Blips */}
          <div className="absolute top-1/4 right-1/3 w-2 h-2 rounded-full bg-[#00f2fe] animate-ping" />
          <div className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 rounded-full bg-[#38ef7d] animate-pulse" />

          {/* Center Sonar Icon */}
          <div className="relative z-10 p-3 rounded-full bg-[#020813]/90 border border-[#00f2fe]/50 shadow-[0_0_20px_rgba(0,242,254,0.4)]">
            <Waves className="w-8 h-8 text-[#00f2fe] animate-pulse" />
          </div>

          {/* Depth Callout Overlay */}
          <span className="absolute top-3 left-1/2 -translate-x-1/2 text-[10px] text-[#00f2fe]/60 tracking-widest">
            DEPTH: -550M
          </span>
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] text-[#00f2fe]/60 tracking-widest">
            MESOPELAGIC ZONE
          </span>
        </div>

        {/* Progress Info */}
        <div className="mt-8 text-center flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-cyan-300/80">
            <Cpu className="w-4 h-4 text-[#00f2fe] animate-spin" />
            <span>SYNCHRONIZING HYDRODYNAMIC MESH...</span>
          </div>

          {/* Progress Bar */}
          <div className="w-64 sm:w-80 h-2 bg-slate-900/80 rounded-full border border-[#00f2fe]/30 overflow-hidden relative">
            <div
              className="h-full bg-gradient-to-r from-[#4facfe] via-[#00f2fe] to-[#00e5ff] transition-all duration-300 shadow-[0_0_12px_#00f2fe]"
              style={{ width: `${displayProgress}%` }}
            />
          </div>

          <div className="flex justify-between w-64 sm:w-80 text-xs text-[#00f2fe]/70 mt-1">
            <span>TUNA_FISH.GLB</span>
            <span className="font-bold text-[#00f2fe]">{displayProgress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
