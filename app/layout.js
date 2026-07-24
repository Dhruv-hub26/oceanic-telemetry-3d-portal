import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "OCEANIC TELEMETRY // Pacific Bluefin & Yellowfin Tuna 3D Experience",
  description: "Ultra-premium, cinematic 3D underwater ocean experience and interactive real-time telemetry dashboard for the Pacific Bluefin and Yellowfin Tuna.",
  keywords: ["Ocean Telemetry", "Tuna 3D Model", "Three.js Underwater", "Pacific Bluefin", "Yellowfin Tuna", "Marine Biology"],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-[#020813] text-[#e2f1ff] selection:bg-[#00f2fe] selection:text-[#020813] flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
