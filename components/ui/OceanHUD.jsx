'use client';

import React from 'react';
import {
  Rotate3d,
  Video,
  Compass,
  Moon,
  Sun,
  Flame,
  Scan,
  Zap,
  RotateCcw,
  Waves,
  Shield,
  Layers,
  ChevronDown
} from 'lucide-react';
import SoundController from '../SoundController';
import TelemetryCards from './TelemetryCards';

export default function OceanHUD({
  cameraMode,
  setCameraMode,
  lightMode,
  setLightMode,
  isWireframe,
  setIsWireframe,
  isTurbo,
  setIsTurbo,
  isAudioEnabled,
  setIsAudioEnabled,
  onResetView,
}) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-3 sm:p-6 z-20 overflow-hidden">
      {/* 1. TOP NAVIGATION HEADER */}
      <header className="pointer-events-auto w-full glass-panel rounded-2xl p-3 sm:px-6 sm:py-3.5 flex items-center justify-between shadow-2xl border border-[#00e5ff]/20">
        {/* Left Brand Identifier */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-[#00f2fe]/10 border border-[#00f2fe]/30 shadow-[0_0_15px_rgba(0,242,254,0.2)]">
            <Waves className="w-5 h-5 text-[#00f2fe] animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xs sm:text-base font-bold font-mono tracking-wider text-white">
                OCEANIC TELEMETRY
              </h1>
              <span className="hidden md:inline-block px-2 py-0.5 rounded text-[10px] font-mono bg-[#00f2fe]/15 text-[#00f2fe] border border-[#00f2fe]/30">
                DEEP SEA EXPLORER // V2.4
              </span>
            </div>
            <p className="text-[10px] font-mono text-cyan-300/70 hidden sm:block">
              PACIFIC BLUEFIN & YELLOWFIN TUNA TELEMETRY MONITOR
            </p>
          </div>
        </div>

        {/* Center Quick Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-mono text-slate-300">
          <button
            onClick={() => scrollToSection('telemetry-dashboard')}
            className="hover:text-[#00f2fe] transition-colors"
          >
            Chrono-Depth
          </button>
          <button
            onClick={() => scrollToSection('hydrodynamics')}
            className="hover:text-[#00f2fe] transition-colors"
          >
            Hydrodynamics
          </button>
          <button
            onClick={() => scrollToSection('ecosystem')}
            className="hover:text-[#00f2fe] transition-colors"
          >
            Ecosystem
          </button>
          <button
            onClick={() => scrollToSection('conservation')}
            className="hover:text-[#00f2fe] transition-colors"
          >
            Conservation Status
          </button>
        </nav>

        {/* Right Audio Sound Controller */}
        <div className="flex items-center gap-3">
          <SoundController
            isAudioEnabled={isAudioEnabled}
            setIsAudioEnabled={setIsAudioEnabled}
          />
        </div>
      </header>

      {/* 2. CENTER CANVAS CONTROLS & HUD OVERLAYS */}
      <div className="pointer-events-none flex flex-col justify-between my-auto py-4">
        {/* Left Side Control Panel */}
        <div className="pointer-events-auto self-start flex flex-col gap-2.5 glass-panel p-2.5 rounded-2xl border border-[#00e5ff]/20 max-w-[200px] sm:max-w-none">
          <span className="text-[10px] font-mono uppercase text-slate-400 px-2 tracking-wider">
            Camera Mode
          </span>
          <div className="flex flex-col sm:flex-row gap-1.5">
            <button
              onClick={() => setCameraMode('ORBIT')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                cameraMode === 'ORBIT'
                  ? 'bg-[#00f2fe]/20 text-[#00f2fe] border border-[#00f2fe]/50 shadow-[0_0_12px_rgba(0,242,254,0.3)]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <Rotate3d className="w-3.5 h-3.5" />
              <span>Orbit</span>
            </button>
            <button
              onClick={() => setCameraMode('CINEMATIC')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                cameraMode === 'CINEMATIC'
                  ? 'bg-[#00f2fe]/20 text-[#00f2fe] border border-[#00f2fe]/50 shadow-[0_0_12px_rgba(0,242,254,0.3)]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>Cinematic</span>
            </button>
            <button
              onClick={() => setCameraMode('TUNNEL')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                cameraMode === 'TUNNEL'
                  ? 'bg-[#00f2fe]/20 text-[#00f2fe] border border-[#00f2fe]/50 shadow-[0_0_12px_rgba(0,242,254,0.3)]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Abyss Tunnel</span>
            </button>
          </div>

          <div className="h-[1px] bg-slate-800/80 my-1" />

          {/* Lighting Mode Selector */}
          <span className="text-[10px] font-mono uppercase text-slate-400 px-2 tracking-wider">
            Lighting Shift
          </span>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setLightMode('BIOLUMINESCENT')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono ${
                lightMode === 'BIOLUMINESCENT'
                  ? 'bg-[#00f2fe]/20 text-[#00f2fe] border border-[#00f2fe]/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Moon className="w-3 h-3" />
              <span>Abyss</span>
            </button>
            <button
              onClick={() => setLightMode('DAYLIGHT')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono ${
                lightMode === 'DAYLIGHT'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sun className="w-3 h-3" />
              <span>Surface</span>
            </button>
            <button
              onClick={() => setLightMode('THERMAL')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono ${
                lightMode === 'THERMAL'
                  ? 'bg-pink-500/20 text-pink-400 border border-pink-500/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Flame className="w-3 h-3" />
              <span>Thermal</span>
            </button>
          </div>

          <div className="h-[1px] bg-slate-800/80 my-1" />

          {/* Special View Modes & Reset */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsWireframe(!isWireframe)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                isWireframe
                  ? 'bg-[#00f2fe]/25 text-[#00f2fe] border border-[#00f2fe] shadow-[0_0_15px_rgba(0,242,254,0.4)]'
                  : 'bg-slate-900/60 text-slate-300 hover:text-white border border-slate-700/50'
              }`}
            >
              <Scan className="w-3.5 h-3.5" />
              <span>{isWireframe ? 'X-RAY ON' : 'X-Ray Scan'}</span>
            </button>

            <button
              onClick={() => setIsTurbo(!isTurbo)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                isTurbo
                  ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400 shadow-[0_0_15px_rgba(56,239,125,0.4)]'
                  : 'bg-slate-900/60 text-slate-300 hover:text-white border border-slate-700/50'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{isTurbo ? 'TURBO SPRINT' : 'Sprint Mode'}</span>
            </button>

            <button
              onClick={onResetView}
              className="p-1.5 rounded-lg bg-slate-900/60 text-slate-400 hover:text-white border border-slate-700/50 transition-colors"
              title="Reset Viewpoint"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM TELEMETRY STATS GRID */}
      <div className="pointer-events-auto w-full flex flex-col gap-3">
        <TelemetryCards isTurbo={isTurbo} />

        {/* Scroll Down Hint */}
        <div className="flex justify-center items-center gap-1 text-[11px] font-mono text-cyan-300/60 animate-bounce pt-1">
          <span>SCROLL DOWN FOR DEEP TELEMETRY & OCEANOGRAPHY DATA</span>
          <ChevronDown className="w-3.5 h-3.5" />
        </div>
      </div>
    </div>
  );
}
