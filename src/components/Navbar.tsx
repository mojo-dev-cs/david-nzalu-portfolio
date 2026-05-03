"use client";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-100 mix-blend-difference px-8 py-10 flex justify-between items-end pointer-events-none">
      <div className="pointer-events-auto">
        <p className="font-serif text-2xl text-white lowercase">nzalu.</p>
      </div>
      
      <nav className="flex flex-col items-end gap-2 pointer-events-auto">
        {['About', 'Work', 'Contact'].map((item) => (
          <motion.a 
            key={item}
            href={`#${item.toLowerCase()}`}
            whileHover={{ x: -10 }}
            className="text-white label-sm hover:text-white/60 transition-colors"
          >
            {item}
          </motion.a>
        ))}
      </nav>
    </header>
  );
}