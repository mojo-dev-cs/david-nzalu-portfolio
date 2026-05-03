"use client";
import { motion } from "framer-motion";

const works = [
  { title: "Techwise Solutions", tag: "Innovation", desc: "Leading digital transformation." },
  { title: "DDAK Advocacy", tag: "Impact", desc: "Disability rights & inclusion." },
  { title: "Global Systems", tag: "Enterprise", desc: "UN & Health digitization." }
];

export default function Work() {
  return (
    <section className="py-32 px-6 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-20">
          <span className="label-sm mb-4">02 / Experience</span>
          <h2 className="font-serif text-5xl italic">Pillars of Service</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {works.map((work, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="glass-card p-10 flex flex-col justify-between min-h-80"
            >
              <div>
                <span className="text-[10px] font-bold py-1 px-3 bg-accent/10 text-accent rounded-full uppercase tracking-tighter">
                  {work.tag}
                </span>
                <h3 className="font-serif text-3xl mt-6">{work.title}</h3>
                <p className="text-sm text-foreground/50 mt-4 leading-relaxed">
                  {work.desc}
                </p>
              </div>
              <button className="mt-8 text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
                Learn More <span>→</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}