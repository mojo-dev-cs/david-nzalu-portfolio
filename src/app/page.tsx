"use client"; // This is mandatory for using motion in the app router

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";

export default function Home() {
  return (
    <main className="relative bg-background">
      <Navbar />
      <Hero />
      
      {/* Visual Break - Large Text Scroll */}
      <section className="overflow-hidden py-20 border-b border-border">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap text-[12vw] font-serif leading-none opacity-[0.03] pointer-events-none select-none"
        >
          INNOVATION • ACCOUNTABILITY • SERVANT LEADERSHIP • 
          INNOVATION • ACCOUNTABILITY • SERVANT LEADERSHIP • 
        </motion.div>
      </section>

      <Work />

      {/* Philosophy Section */}
      <section className="px-8 py-60 bg-foreground text-white">
        <div className="max-w-350 mx-auto text-center">
            <span className="label-sm text-white/40! mb-12 block">03 / Philosophy</span>
            <h2 className="font-serif text-5xl md:text-[8rem] leading-[0.85] lowercase tracking-tighter text-white">
                Integrity <br />
                <span className="text-white/20 italic">at scale.</span>
            </h2>
            <div className="mt-20 flex justify-center">
                <p className="max-w-md text-white/50 text-sm leading-relaxed font-sans uppercase tracking-widest text-[10px]">
                   Dr. David Nzalu Kiluvutu leverages technical mastery and ethical 
                   leadership to build systems that prioritize human dignity and 
                   community progress.
                </p>
            </div>
        </div>
      </section>
    </main>
  );
}