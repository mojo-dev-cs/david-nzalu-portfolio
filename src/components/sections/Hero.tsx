"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden">
      {/* Background Decorative Blobs for Depth */}
      <div className="absolute top-[-10%] right-[-10%] w-125 h-125 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left: Refined Typography */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="label-sm text-accent! mb-6 block">Innovator & Leader</span>
          <h1 className="font-serif text-6xl md:text-8xl leading-[1.1] tracking-tight mb-8">
            Dr. David <br />
            <span className="italic font-light opacity-80">Nzalu.</span>
          </h1>
          <p className="text-foreground/60 text-lg max-w-md leading-relaxed mb-10">
            Dedicated to transformative leadership and technical excellence through a 
            lens of service and integrity.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="btn-premium">Explore Projects</button>
            <button className="px-8 py-4 border border-foreground/10 rounded-full font-medium hover:bg-white transition shadow-sm">
              Read Biography
            </button>
          </div>
        </motion.div>

        {/* Right: The Bubble Card Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="glass-card p-4 aspect-4/5 relative"
        >
          <div className="w-full h-full overflow-hidden rounded-4xl">
            <img 
              src="/images/hero-photo.jpg" 
              className="w-full h-full object-cover" // Grayscale removed
              alt="Dr. David Nzalu"
            />
          </div>
          
          {/* Floating Bubble Badge */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-6 -left-6 glass-card px-6 py-4 shadow-xl border-white"
          >
            <p className="text-[10px] font-bold text-accent uppercase tracking-widest mb-1">Status</p>
            <p className="text-sm font-medium">PhD • Techwise Director</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}