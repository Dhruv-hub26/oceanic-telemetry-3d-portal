'use client';

import React from 'react';
import { Gauge, Anchor, Weight, Flame, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TelemetryCards({ isTurbo = false }) {
  const telemetryData = [
    {
      id: 'speed',
      label: 'PEAK VELOCITY',
      value: isTurbo ? '110 KM/H' : '75 KM/H',
      subValue: isTurbo ? '(68 MPH • TURBO SPRINT)' : '(46 MPH • HYDRO-BURST)',
      icon: Gauge,
      accent: '#00f2fe',
      detail: 'Peak Hydrodynamic Acceleration',
      highlight: isTurbo ? 'TURBO ACTIVE' : 'OPTIMAL',
    },
    {
      id: 'depth',
      label: 'MAX DEPTH CAPABILITY',
      value: '550 METERS',
      subValue: '(1,800 FT • MESOPELAGIC)',
      icon: Anchor,
      accent: '#4facfe',
      detail: 'Twilight Zone Penetration',
      highlight: 'HIGH PRESSURE',
    },
    {
      id: 'mass',
      label: 'MAXIMUM BODY MASS',
      value: '450 KG',
      subValue: '(990 LBS • APEX PREDATOR)',
      icon: Weight,
      accent: '#00e5ff',
      detail: 'Torpedo Aerodynamic Muscle',
      highlight: 'FULL ADULT',
    },
    {
      id: 'temp',
      label: 'CORE INTERNAL TEMP',
      value: '27°C',
      subValue: '(WARM-BLOODED • RETE MIRABILE)',
      icon: Flame,
      accent: '#ff4081',
      detail: 'Vascular Countercurrent Heat',
      highlight: 'ENDOTHERMIC',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full">
      {telemetryData.map((stat, idx) => {
        const IconComponent = stat.icon;
        return (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ duration: 0.3, delay: idx * 0.08 }}
            className="glass-panel p-3.5 sm:p-4 rounded-2xl border border-[#00e5ff]/35 hover:border-[#00e5ff] hover:shadow-[0_0_25px_rgba(0,229,255,0.3)] transition-all duration-300 group relative overflow-hidden"
          >
            {/* Top Stat Bar */}
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] sm:text-xs font-mono tracking-widest text-slate-400 group-hover:text-cyan-300 transition-colors">
                {stat.label}
              </span>
              <div
                className="p-1.5 rounded-lg bg-[#020813]/80 border border-[#00e5ff]/30 shadow-[0_0_10px_rgba(0,229,255,0.15)]"
                style={{ color: stat.accent }}
              >
                <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
            </div>

            {/* Main Value */}
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg sm:text-2xl font-bold font-mono tracking-tight text-white group-hover:text-[#00f2fe] transition-colors">
                {stat.value}
              </span>
              <span className="text-[10px] font-mono text-cyan-400/80 hidden sm:inline">
                {stat.highlight}
              </span>
            </div>

            {/* Subvalue */}
            <p className="text-[11px] font-mono text-cyan-300/80 mt-0.5 truncate">
              {stat.subValue}
            </p>

            {/* Detail Footer */}
            <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span className="truncate">{stat.detail}</span>
              <Activity className="w-3 h-3 text-[#00f2fe]/70 animate-pulse shrink-0" />
            </div>

            {/* Electric Cyan Neon Glow Overlay */}
            <div
              className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-40 transition-opacity duration-500"
              style={{ backgroundColor: stat.accent }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
