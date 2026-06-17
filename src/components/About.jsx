import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yImage = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const yBox = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="about" ref={containerRef} className="py-32 px-6 md:px-12 lg:px-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#FFA71A]/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
        
        {/* LEFT 50% - Typography & Details */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col gap-8"
        >
          <div className="flex items-center gap-4">
            <span className="w-12 h-[1px] bg-[#FFA71A]"></span>
            <p className="text-[#FFA71A] text-xs tracking-[0.4em] font-bold uppercase">
              The Artisan's Journey
            </p>
          </div>
          
          <h2 className="font-playfair text-5xl md:text-6xl lg:text-7xl text-[#FAF9F6] leading-[1.1] font-bold">
            Quality Work. <br />
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#FFA71A] to-[#F2C326]">Built to Last.</span>
          </h2>
          
          <div className="space-y-6 text-[#FAF9F6]/70 font-inter text-lg leading-relaxed font-light">
            <p>
              Micro Laser Art was founded in 2010 by <strong className="text-[#FAF9F6] font-medium">Girdhari Singh Rajpurohit</strong> in Chennai. For over 14 years, we have mastered the art of corporate gifting, transforming raw crystal, premium wood, and finest metal into breathtaking awards.
            </p>
            <p>
              We pride ourselves on flawless manufacturing. Whether it's a singular bespoke masterpiece or thousands of awards for a grand gala, every piece is precision-cut, meticulously polished, and hand-finished to perfection.
            </p>
          </div>
          
          <div className="grid grid-cols-3 gap-8 mt-4 py-8 border-y border-white/10">
            {[
              { value: "2010", label: "Started In" },
              { value: "10+", label: "Master Craftsmen" },
              { value: "Pan", label: "India Delivery" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 + 0.5, duration: 0.8 }}
              >
                <span className="font-playfair text-4xl lg:text-5xl text-[#FAF9F6] font-bold block mb-2">{stat.value}</span>
                <span className="text-[#FFA71A] text-[10px] tracking-widest uppercase font-bold">{stat.label}</span>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-4 flex items-center gap-6 group cursor-default">
             <div className="w-16 h-16 rounded-full border border-[#FFA71A]/30 bg-[#FFA71A]/10 flex items-center justify-center font-playfair font-bold text-2xl text-[#FFA71A] group-hover:bg-[#FFA71A] group-hover:text-[#1F1C18] transition-colors duration-500">
               G
             </div>
             <div>
               <div className="text-[#FAF9F6] font-bold tracking-wide text-lg">Girdhari Singh Rajpurohit</div>
               <div className="text-[#FFA71A] font-serif text-sm italic mt-1">Founder & Master Craftsman</div>
             </div>
          </div>
        </motion.div>

        {/* RIGHT 50% - Images & Parallax */}
        <div className="relative h-full w-full flex items-center justify-center pt-16 lg:pt-0">
          {/* Main Image with Parallax */}
          <motion.div 
            style={{ y: yImage }}
            className="relative w-[90%] max-w-[480px] aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.6)] border border-white/10 mx-auto"
          >
             {/* Gradient overlay for depth */}
             <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60 z-10 pointer-events-none" />
             <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors duration-700 z-10" />
             <img src="/craftsman_about.png" alt="Master Craftsman" className="w-full h-full object-cover" />
          </motion.div>
          
          {/* Floating Glassmorphic Experience Box */}
          <motion.div 
            style={{ y: yBox }}
            className="absolute -left-4 lg:-left-12 bottom-0 lg:bottom-[15%] w-[260px] h-[260px] bg-[#1F1C18]/80 backdrop-blur-2xl rounded-3xl border border-[#FAF9F6]/15 shadow-[0_40px_80px_rgba(0,0,0,0.8)] flex items-center justify-center p-6 hover:border-[#FFA71A]/50 transition-all duration-500 group z-20"
          >
             <div className="w-full h-full border border-[#FFA71A]/20 rounded-2xl flex flex-col items-center justify-center relative bg-gradient-to-br from-white/5 to-transparent overflow-hidden">
               {/* Inner glow */}
               <div className="absolute inset-0 bg-[#FFA71A]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none" />
               
               <div className="relative z-10 text-center space-y-3">
                 <span className="font-playfair text-6xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-b from-[#FAF9F6] to-[#FFA71A] font-bold block filter drop-shadow-lg">14+</span>
                 <div className="h-[1px] w-12 bg-[#FFA71A] mx-auto opacity-50" />
                 <span className="text-[#FAF9F6] text-[10px] tracking-[0.3em] uppercase font-bold block leading-relaxed">Years Of<br/>Mastery</span>
               </div>
             </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
