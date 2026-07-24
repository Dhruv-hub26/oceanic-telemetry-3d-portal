'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Radio } from 'lucide-react';

export default function SoundController({ isAudioEnabled, setIsAudioEnabled }) {
  const audioCtxRef = useRef(null);
  const gainNodeRef = useRef(null);
  const sonarIntervalRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isAudioEnabled) {
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.2);
      }
      if (sonarIntervalRef.current) clearInterval(sonarIntervalRef.current);
      setIsPlaying(false);
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Master Gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.01, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 1.5);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // 1. Synthesize Brown Noise for Deep Ocean Ambient Rumble
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5; // Gain boost
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Low Pass Filter for deep ocean pressure sound
      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(140, ctx.currentTime);
      lowpass.Q.setValueAtTime(4, ctx.currentTime);

      // LFO for ocean wave swells
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.12, ctx.currentTime); // slow swell
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(40, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(lowpass.frequency);

      whiteNoise.connect(lowpass);
      lowpass.connect(masterGain);

      whiteNoise.start();
      lfo.start();

      // 2. Synthesize Sonar Ping Function
      const triggerSonarPing = () => {
        if (!audioCtxRef.current || !isAudioEnabled) return;
        const now = ctx.currentTime;
        const pingOsc = ctx.createOscillator();
        const pingGain = ctx.createGain();
        const pingFilter = ctx.createBiquadFilter();

        pingOsc.type = 'sine';
        pingOsc.frequency.setValueAtTime(1050, now);
        pingOsc.frequency.exponentialRampToValueAtTime(620, now + 0.4);

        pingFilter.type = 'bandpass';
        pingFilter.frequency.setValueAtTime(800, now);
        pingFilter.Q.setValueAtTime(6, now);

        pingGain.gain.setValueAtTime(0.001, now);
        pingGain.gain.linearRampToValueAtTime(0.12, now + 0.03);
        pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

        pingOsc.connect(pingFilter);
        pingFilter.connect(pingGain);
        pingGain.connect(masterGain);

        pingOsc.start(now);
        pingOsc.stop(now + 1.5);
      };

      // Trigger initial ping after delay, then periodically
      setTimeout(triggerSonarPing, 800);
      sonarIntervalRef.current = setInterval(triggerSonarPing, 7500);

      setIsPlaying(true);

      return () => {
        if (whiteNoise) {
          try { whiteNoise.stop(); } catch (e) {}
        }
        if (lfo) {
          try { lfo.stop(); } catch (e) {}
        }
        if (sonarIntervalRef.current) clearInterval(sonarIntervalRef.current);
      };
    } catch (err) {
      console.warn("Audio Context initialization deferred:", err);
    }
  }, [isAudioEnabled]);

  const toggleAudio = () => {
    setIsAudioEnabled(!isAudioEnabled);
  };

  return (
    <button
      onClick={toggleAudio}
      className={`flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border transition-all duration-300 text-xs font-mono tracking-wider ${
        isAudioEnabled
          ? 'bg-[#00f2fe]/10 border-[#00f2fe]/40 text-[#00f2fe] shadow-[0_0_15px_rgba(0,242,254,0.3)]'
          : 'bg-slate-900/60 border-slate-700/50 text-slate-400 hover:text-white hover:border-slate-500'
      }`}
      title={isAudioEnabled ? 'Mute Hydro-Acoustic Sonar' : 'Enable Hydro-Acoustic Sonar Ambiance'}
    >
      {isAudioEnabled ? (
        <>
          <Volume2 className="w-4 h-4 text-[#00f2fe] animate-pulse" />
          <span className="hidden sm:inline">SONAR ACTIVE</span>
          <div className="flex items-end gap-0.5 h-3">
            <span className="w-0.5 h-2 bg-[#00f2fe] animate-[bounce_1s_infinite_100ms]"></span>
            <span className="w-0.5 h-3 bg-[#00f2fe] animate-[bounce_1s_infinite_300ms]"></span>
            <span className="w-0.5 h-1.5 bg-[#00f2fe] animate-[bounce_1s_infinite_200ms]"></span>
          </div>
        </>
      ) : (
        <>
          <VolumeX className="w-4 h-4" />
          <span className="hidden sm:inline">AUDIO OFF</span>
        </>
      )}
    </button>
  );
}
