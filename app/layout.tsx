import type { Metadata } from "next";
import { Geist, Geist_Mono,Schibsted_Grotesk,Martian_Mono } from "next/font/google";
import "./globals.css";
import LightRays from "@/components/LightRays";
import Navbar from "@/components/Navbar";
const SchibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const MartianMono  = Geist_Mono({
  variable: "--font-martian-mono ",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dev event",
  description: "Hub for events",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${SchibstedGrotesk.variable} ${MartianMono .variable} antialiased min-h-screen `}
      >
        <Navbar />
        <div className="absolute inset-0 top-0 z-[-1] min-h-screen"> <LightRays
    raysOrigin="top-center"
    raysColor="#5dfeca"
    raysSpeed={1}
    lightSpread={0.9}
    rayLength={3}
    followMouse={true}
    mouseInfluence={0.02}
    noiseAmount={0}
    distortion={0.01}
    className="custom-rays"
    pulsating={false}
    fadeDistance={1}
    saturation={1}
/></div>

 

        {children}
      </body>
    </html>
  );
}
