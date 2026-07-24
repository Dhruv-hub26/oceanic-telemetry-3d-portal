# 🌊 OCEANIC TELEMETRY // DEEP SEA 3D EXPLORER Portal

An ultra-premium, interactive 3D underwater simulation and oceanography telemetry portal engineered for the Pacific Bluefin & Yellowfin Tuna. Built using **Next.js 15 (App Router), React, Three.js (React Three Fiber & Drei), Framer Motion, Tailwind CSS, and Web Audio API**.

![Next.js 15](https://img.shields.io/badge/NEXT.JS-v15-black?style=flat-spacing&logo=next.js)
![Three.js](https://img.shields.io/badge/THREEJS-r160-00E5FF?style=flat-spacing&logo=three.js&logoColor=black)
![WebGL Canvas](https://img.shields.io/badge/WEBGL-60FPS-emerald?style=flat-spacing)

---

## ⚡ CORE PIPELINE FEATURES

* **Live 3D Hydrodynamic Physics:** Real-time lateral tail undulation (sine-wave mechanics), yaw/roll pitch stabilization, and procedural swimming motion applied to high-fidelity GLB models.
* **Volumetric Ocean Environment:** Deep-sea caustics light projection, underwater volumetric fog, glowing bioluminescent plankton, and floating micro-bubble clouds.
* **Multi-View Camera System:** Interactive switching between **Free Orbit Controls**, **Cinematic Tracking**, and **Abyss Tunnel Perspective**.
* **Synthesized Undersea Audio:** Native Web Audio API configuration generating low-frequency brown-noise ocean rumbles and periodic sonar pings without external asset dependencies.
* **Interactive Telemetry HUD:** Real-time metrics tracking burst velocity (75 km/h), mesopelagic dive limits (550m), warm-blooded body mass, and Rete Mirabile countercurrent vascular heating.
* **Dynamic Chrono-Depth Slider:** Interactive depth gauge displaying water pressure (ATM), light penetration %, and marine biology zones from surface to midnight deep.

---

## 🛠️ TECH STACK ARCHITECTURE

* **Framework:** Next.js 15 (App Router) + React
* **3D & WebGL Matrix:** Three.js, `@react-three/fiber`, `@react-three/drei`
* **Animations & UI Physics:** `framer-motion`
* **Styling & Theme:** Tailwind CSS with custom Glassmorphism & Neon Cyan tokens
* **Icons & Audio:** `lucide-react` + Web Audio API (Procedural Oscillators)

---

## 🚀 LOCAL DEVELOPMENT SETTINGS

Follow these quick commands to spin up the local project environment:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git](https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git)
   cd YOUR_REPO_NAME
Install exact node dependencies:

Bash
npm install
Launch local Next.js workspace server:

Bash
npm run dev
Open in Browser:
Navigate straight to http://localhost:3000.

📦 PRODUCTION COMPILATION
To generate a fully optimized static and server-rendered production build:

npm run build# oceanic-telemetry-3d-portal
