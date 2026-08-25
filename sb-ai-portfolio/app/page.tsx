"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import BootSequence from "@/components/BootSequence";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import AILab from "@/components/AILab";
import Timeline from "@/components/Timeline";
import Venture from "@/components/Venture";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// chat loads lazily — it's below the fold of every interaction
const AIChat = dynamic(() => import("@/components/AIChat"), { ssr: false });
const AICore = dynamic(() => import("@/components/AICore"), { ssr: false });
const Cursor = dynamic(() => import("@/components/Cursor"), { ssr: false });

export default function Home() {
  const [booted, setBooted] = useState(false);

  return (
    <>
      <BootSequence onDone={() => setBooted(true)} />
      <main className={booted ? "opacity-100" : "opacity-0"}>
        <Navbar />
        <Hero />
        <StatsBar />
        <div className="mt-14">
          <Marquee />
        </div>
        <About />
        <AICore />
        <Skills />
        <Projects />
        <AILab />
        <Timeline />
        <Venture />
        <Blog />
        <Marquee reverse />
        <Contact />
        <Footer />
        <AIChat />
        <Cursor />
      </main>
    </>
  );
}
