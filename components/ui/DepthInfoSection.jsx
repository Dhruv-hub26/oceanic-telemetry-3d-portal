'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldAlert,
  Compass,
  Thermometer,
  Zap,
  Activity,
  Layers,
  Globe,
  Fish,
  Anchor,
  Sparkles,
  ChevronRight,
  Info,
  Flame
} from 'lucide-react';

export default function DepthInfoSection() {
  const [activeTab, setActiveTab] = useState('hydrodynamics');
  const [selectedDepth, setSelectedDepth] = useState(250); // meters

  // Depth Zone Metadata Calculations
  const getDepthZoneInfo = (depth) => {
    if (depth <= 200) {
      return {
        zone: 'Epipelagic (Sunlight Zone)',
        temp: `${(25 - (depth / 200) * 10).toFixed(1)}°C`,
        pressure: `${(1 + depth / 10).toFixed(0)} ATM`,
        light: `${(100 - (depth / 200) * 95).toFixed(0)}%`,
        species: 'Yellowfin Tuna, Flying Fish, Dolphins, Whale Sharks',
        desc: 'Upper sunlit oceanic layer where intense photosynthesis fuels marine food webs.',
      };
    } else if (depth <= 1000) {
      return {
        zone: 'Mesopelagic (Twilight Zone)',
        temp: `${(15 - ((depth - 200) / 800) * 11).toFixed(1)}°C`,
        pressure: `${(1 + depth / 10).toFixed(0)} ATM`,
        light: `${(5 - ((depth - 200) / 800) * 4.9).toFixed(1)}%`,
        species: 'Pacific Bluefin Tuna (Diving), Lanternfish, Humboldt Squid',
        desc: 'Faint blue twilight realm. Primary diving depth for adult Bluefin pursuing squid.',
      };
    } else {
      return {
        zone: 'Bathypelagic (Midnight Zone)',
        temp: '3.2°C',
        pressure: `${(1 + depth / 10).toFixed(0)} ATM`,
        light: '0.0% (Total Darkness)',
        species: 'Anglerfish, Gulper Eel, Deep Ocean Plankton',
        desc: 'Absolute darkness and extreme hydrostatic pressure. Eternal freezing abyss.',
      };
    }
  };

  const currentZone = getDepthZoneInfo(selectedDepth);

  const tabs = [
    { id: 'hydrodynamics', label: 'Hydrodynamics', icon: Zap },
    { id: 'endothermic', label: 'Endothermic Apex', icon: Thermometer },
    { id: 'migration', label: 'Migration Corridor', icon: Globe },
    { id: 'conservation', label: 'Conservation & Ecosystem', icon: ShieldAlert },
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-16 space-y-12 relative z-30 font-sans">
      {/* 1. CHRONO-DEPTH INTERACTIVE ZONE SELECTOR */}
      <div id="chrono-depth" className="glass-panel p-6 sm:p-8 rounded-3xl border border-[#00e5ff]/25 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00f2fe] tracking-widest uppercase mb-1">
              <Anchor className="w-4 h-4" />
              <span>Chrono-Depth Submersible Telemetry</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white">
              MESOPELAGIC DIVING SPECTRUM
            </h2>
          </div>
          <div className="flex items-center gap-3 bg-[#020813]/80 p-3 rounded-2xl border border-[#00e5ff]/20 font-mono text-xs text-cyan-300">
            <span>SELECTED DEPTH:</span>
            <span className="text-xl font-bold text-[#00f2fe]">{selectedDepth} METERS</span>
          </div>
        </div>

        {/* Depth Slider */}
        <div className="space-y-4">
          <input
            type="range"
            min="10"
            max="1500"
            step="10"
            value={selectedDepth}
            onChange={(e) => setSelectedDepth(Number(e.target.value))}
            className="w-full h-3 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-[#00f2fe] border border-[#00e5ff]/30 shadow-[0_0_15px_rgba(0,242,254,0.3)]"
          />

          <div className="flex justify-between text-[11px] font-mono text-slate-400 px-1">
            <span>0m (Surface)</span>
            <span>200m (Epipelagic)</span>
            <span>550m (Tuna Peak Dive)</span>
            <span>1,000m (Twilight Limit)</span>
            <span>1,500m (Midnight Deep)</span>
          </div>
        </div>

        {/* Dynamic Zone Readout Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-[#020813]/60 p-4 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Oceanic Zone</span>
            <p className="text-sm font-bold font-mono text-[#00f2fe] mt-1">{currentZone.zone}</p>
          </div>
          <div className="bg-[#020813]/60 p-4 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Water Temp</span>
            <p className="text-sm font-bold font-mono text-pink-400 mt-1">{currentZone.temp}</p>
          </div>
          <div className="bg-[#020813]/60 p-4 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Hydrostatic Pressure</span>
            <p className="text-sm font-bold font-mono text-cyan-300 mt-1">{currentZone.pressure}</p>
          </div>
          <div className="bg-[#020813]/60 p-4 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Solar Light Penetration</span>
            <p className="text-sm font-bold font-mono text-amber-300 mt-1">{currentZone.light}</p>
          </div>
        </div>

        <p className="text-xs font-mono text-slate-300 mt-4 bg-slate-900/40 p-3 rounded-xl border border-slate-800/60">
          <Info className="w-4 h-4 text-[#00f2fe] inline mr-2" />
          {currentZone.desc} <strong className="text-[#00f2fe]">Key Marine Fauna:</strong> {currentZone.species}
        </p>
      </div>

      {/* 2. TABBED OCEANOGRAPHY & TELEMETRY DASHBOARD */}
      <div id="hydrodynamics" className="glass-panel p-6 sm:p-8 rounded-3xl border border-[#00e5ff]/20 shadow-2xl">
        {/* Tab Navigation Header */}
        <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-4 mb-8">
          {tabs.map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-mono text-xs sm:text-sm transition-all duration-300 ${
                  isActive
                    ? 'bg-[#00f2fe]/20 text-[#00f2fe] border border-[#00f2fe]/50 shadow-[0_0_20px_rgba(0,242,254,0.25)]'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50 border border-transparent'
                }`}
              >
                <IconComp className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Contents */}
        <AnimatePresence mode="wait">
          {activeTab === 'hydrodynamics' && (
            <motion.div
              key="hydro"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#00f2fe] bg-[#00f2fe]/10 px-3 py-1 rounded-full border border-[#00f2fe]/30">
                  <Zap className="w-3.5 h-3.5" />
                  HYDRODYNAMIC BULLET MECHANICS
                </div>
                <h3 className="text-2xl font-bold font-mono text-white">
                  Engineered for Zero-Drag Oceanic Acceleration
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Tuna possess one of the most hydrodynamic body architectures in the animal kingdom. Their streamlined torpedo profile allows them to achieve burst swimming speeds exceeding <strong className="text-[#00f2fe]">75 km/h (46 mph)</strong> when accelerating after prey or navigating open ocean currents.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-[#020813]/60 border border-slate-800">
                    <h4 className="text-xs font-bold font-mono text-cyan-300">Retractable Fin Grooves</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      First dorsal and pectoral fins fold completely flush into specialized body slots during high-speed sprints, eliminating parasite drag.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#020813]/60 border border-slate-800">
                    <h4 className="text-xs font-bold font-mono text-cyan-300">Caudal Keels & Lunate Tail</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Rigid lateral keels at the tail base channel water flow into a high-aspect crescent tail, generating immense mechanical thrust with minimal turbulence.
                    </p>
                  </div>
                </div>
              </div>

              {/* Hydrodynamic Spec Sheet */}
              <div className="bg-[#020813]/80 p-6 rounded-2xl border border-[#00e5ff]/20 flex flex-col justify-between font-mono">
                <h4 className="text-xs text-slate-400 tracking-widest uppercase mb-4 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#00f2fe]" />
                  AERODYNAMIC & DRAG TELEMETRY
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs text-slate-400">DRAG COEFFICIENT (Cd)</span>
                    <span className="text-sm font-bold text-[#00f2fe]">0.024 (COMPARABLE TO JET)</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs text-slate-400">SWIMMING EFFICIENCY</span>
                    <span className="text-sm font-bold text-emerald-400">92% MECHANICAL THRUST</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs text-slate-400">SUBCUTANEOUS CORSELET</span>
                    <span className="text-sm font-bold text-cyan-300">SMOOTH SCALED HEAD & SHOULDER</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-slate-400">BURST ACCELERATION</span>
                    <span className="text-sm font-bold text-pink-400">0 TO 60 KM/H IN 1.8 SEC</span>
                  </div>
                </div>
                <div className="mt-6 p-3 rounded-xl bg-[#00f2fe]/10 border border-[#00f2fe]/30 text-[11px] text-cyan-300">
                  ⚡ Hydrodynamic drag is minimized through micro-textured mucous surface layers that smooth laminar water flow.
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'endothermic' && (
            <motion.div
              key="endo"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              <div className="space-y-4" id="ecosystem">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-pink-400 bg-pink-500/10 px-3 py-1 rounded-full border border-pink-500/30">
                  <Thermometer className="w-3.5 h-3.5" />
                  WARM-BLOODED OCEANIC HUNTER
                </div>
                <h3 className="text-2xl font-bold font-mono text-white">
                  Rete Mirabile: Vascular Countercurrent Heat Exchange
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Unlike most cold-blooded fish whose internal temperature mirrors the sea, tuna are endothermic apex predators. Their extraordinary network of intertwined arteries and veins—known as the <strong className="text-pink-400">Rete Mirabile ("Wonderful Net")</strong>—traps metabolic heat generated by red muscle contraction.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-[#020813]/60 border border-slate-800">
                    <h4 className="text-xs font-bold font-mono text-pink-300">Thermal Advantage in Frigid Depths</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Maintains core body, eye, and brain temperatures up to <strong className="text-pink-400">20°C warmer</strong> than surrounding 3°C mesopelagic sea water, enabling rapid deep dives without muscle slowing.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#020813]/60 border border-slate-800">
                    <h4 className="text-xs font-bold font-mono text-pink-300">High Metabolic Brain Power</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Warmed ocular tissues provide elevated visual acuity and reaction speed in dim twilight waters during squid hunting runs.
                    </p>
                  </div>
                </div>
              </div>

              {/* Thermal Specs */}
              <div className="bg-[#020813]/80 p-6 rounded-2xl border border-pink-500/20 flex flex-col justify-between font-mono">
                <h4 className="text-xs text-slate-400 tracking-widest uppercase mb-4 flex items-center gap-2">
                  <Flame className="w-4 h-4 text-pink-400" />
                  THERMAL & PHYSIOLOGICAL METRICS
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs text-slate-400">CORE MUSCLE TEMP</span>
                    <span className="text-sm font-bold text-pink-400">27°C TO 31°C</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs text-slate-400">HEAT EXCHANGE SYSTEM</span>
                    <span className="text-sm font-bold text-[#00f2fe]">RETE MIRABILE VASCULAR</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs text-slate-400">DIVING THERMAL STABILITY</span>
                    <span className="text-sm font-bold text-emerald-400">UNRESTRICTED 500M+ DIVES</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-slate-400">OXYGEN CONSUMPTION</span>
                    <span className="text-sm font-bold text-amber-300">ULTRA-HIGH O2 EXTRACTION</span>
                  </div>
                </div>
                <div className="mt-6 p-3 rounded-xl bg-pink-500/10 border border-pink-500/30 text-[11px] text-pink-300">
                  🔥 High heart rate and continuous ram-ventilation swimming are required to sustain endothermic metabolism.
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'migration' && (
            <motion.div
              key="mig"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30">
                  <Globe className="w-3.5 h-3.5" />
                  TRANS-PACIFIC MIGRATORY CORRIDORS
                </div>
                <h3 className="text-2xl font-bold font-mono text-white">
                  Navigating 12,000+ Kilometers Across Open Basins
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Pacific Bluefin Tuna spawn in the Western Pacific (around Japan and the Philippines). As juveniles, many embark on a multi-thousand-mile journey across the open Pacific to the rich forage grounds off California and Mexico before returning years later to spawn.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-[#020813]/60 border border-slate-800">
                    <h4 className="text-xs font-bold font-mono text-cyan-300">Magnetic Field Navigation</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Utilizes geomagnetism, solar cues, and olfactory sensors to navigate featureless ocean highways with pinpoint accuracy.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#020813]/60 border border-slate-800">
                    <h4 className="text-xs font-bold font-mono text-cyan-300">Satellite Tagging Datasets</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Pop-up archival tags record position, pressure, depth, and sea surface temperatures for global oceanographic research.
                    </p>
                  </div>
                </div>
              </div>

              {/* Migration Route Graphic Container */}
              <div className="bg-[#020813]/80 p-6 rounded-2xl border border-[#00e5ff]/20 flex flex-col justify-between font-mono">
                <h4 className="text-xs text-slate-400 tracking-widest uppercase mb-3 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#00f2fe]" />
                  PACIFIC OCEAN BASIN ROUTING MAP
                </h4>
                <div className="relative w-full h-48 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center p-4">
                  {/* Oceanic Grid Graphic */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#00f2fe10_1px,transparent_1px),linear-gradient(to_bottom,#00f2fe10_1px,transparent_1px)] bg-[size:16px_16px]" />
                  
                  {/* Simulated Migratory Arc Line */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 150">
                    <path
                      d="M 40 100 Q 150 20 260 90"
                      fill="none"
                      stroke="#00f2fe"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                      className="animate-pulse"
                    />
                    <circle cx="40" cy="100" r="5" fill="#38ef7d" />
                    <circle cx="150" cy="45" r="4" fill="#00f2fe" />
                    <circle cx="260" cy="90" r="5" fill="#ff4081" />
                  </svg>

                  <div className="absolute top-3 left-4 text-[10px] text-emerald-400 font-bold">
                    WESTERN PACIFIC (SPAWNING)
                  </div>
                  <div className="absolute bottom-3 right-4 text-[10px] text-pink-400 font-bold">
                    EASTERN PACIFIC (FORAGING)
                  </div>
                </div>
                <div className="mt-4 flex justify-between text-xs text-slate-400">
                  <span>AVERAGE DAILY SPEED: <strong className="text-white">45 KM/DAY</strong></span>
                  <span>CROSSING TIME: <strong className="text-white">3-4 MONTHS</strong></span>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'conservation' && (
            <motion.div
              key="cons"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              id="conservation"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  ECOSYSTEM BALANCE & CONSERVATION
                </div>
                <h3 className="text-2xl font-bold font-mono text-white">
                  Protecting Oceanic Apex Regulators
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  As top pelagic predators, tuna regulate marine prey populations (squid, sardines, mackerels) and maintain healthy oceanic food web balance. Industrial overfishing and climate-driven sea warming present major threats to spawning biomass.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-[#020813]/60 border border-slate-800">
                    <h4 className="text-xs font-bold font-mono text-amber-300">IUCN Red List Status</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      International quota enforcement and science-based catch limits have initiated stock recovery from historical lows.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#020813]/60 border border-slate-800">
                    <h4 className="text-xs font-bold font-mono text-amber-300">Sustainable Sanctuary Corridors</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Marine Protected Areas (MPAs) restrict high-seas purse-seine fishing during peak spawning windows.
                    </p>
                  </div>
                </div>
              </div>

              {/* Status Spec */}
              <div className="bg-[#020813]/80 p-6 rounded-2xl border border-amber-500/20 flex flex-col justify-between font-mono">
                <h4 className="text-xs text-slate-400 tracking-widest uppercase mb-4 flex items-center gap-2">
                  <Fish className="w-4 h-4 text-amber-400" />
                  CONSERVATION TELEMETRY
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs text-slate-400">PACIFIC BLUEFIN STATUS</span>
                    <span className="text-sm font-bold text-amber-300">NEAR THREATENED (RECOVERING)</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs text-slate-400">YELLOWFIN TUNA STATUS</span>
                    <span className="text-sm font-bold text-emerald-400">LEAST CONCERN / SUSTAINABLE</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs text-slate-400">GLOBAL STOCK MONITORING</span>
                    <span className="text-sm font-bold text-[#00f2fe]">WCPFC & IATTC COMMISSION</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-slate-400">SPAWNING SANCTUARIES</span>
                    <span className="text-sm font-bold text-cyan-300">SEA OF JAPAN / PHILIPPINE SEA</span>
                  </div>
                </div>
                <div className="mt-6 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-300">
                  🛡️ Electronic satellite tags provide real-time telemetry to enforce international catch limits.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
