"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Journey from "@/components/sections/Journey";
import GitHubShowcase from "@/components/sections/GitHubShowcase";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import ScrollProgress from "@/components/effects/ScrollProgress";
import LoadingScreen from "@/components/effects/LoadingScreen";
import CustomCursor from "@/components/effects/CustomCursor";

const ParticleField = dynamic(
  () => import("@/components/effects/ParticleField"),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main>
        <div className="relative">
          <ParticleField />
          <Hero />
        </div>
        <About />
        <Skills />
        <Journey />
        <GitHubShowcase />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
