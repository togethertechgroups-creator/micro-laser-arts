import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 lg:px-24 bg-[#FAF9F6] relative">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[30vw] h-[30vw] bg-gradient-to-tr from-[#E8E4DB]/50 to-transparent rounded-full blur-[100px] pointer-events-none -z-0" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
        
        {/* LEFT 50% */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="w-8 h-px bg-[#C4A45D]"></span>
            <p className="text-[#C4A45D] text-[10px] tracking-[0.4em] font-bold uppercase font-inter">
              About Us
            </p>
          </div>
          
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-7xl text-[#1F1C18] leading-[1.05] mb-8 font-bold tracking-tight">
            Quality Work. <br />
            <span className="italic text-[#C4A45D] font-medium">Built to Last.</span>
          </h2>
          <div className="space-y-6 text-[#5C5852] font-inter text-[15px] leading-[1.8] font-light">
            <p>
              Micro Laser Art was started in 2010 by <strong>Girdhari Singh Rajpurohit</strong> in Chennai. For over 14 years, we have been a leading maker of corporate gifts, transforming crystal, wood, and metal into beautiful awards.
            </p>
            <p>
              We pride ourselves on high-quality manufacturing. Whether you need a single custom piece or thousands of awards for a big event, we make sure every single item is perfectly cut, polished, and finished. 
            </p>
          </div>
          
          <div className="grid grid-cols-3 gap-8 mt-12 py-8 border-y border-[#E8E4DB]/60">
            <div>
              <span className="font-playfair text-4xl lg:text-5xl text-[#1F1C18] font-bold block mb-1">2010</span>
              <span className="text-[#5C5852] text-[10px] tracking-widest uppercase font-bold">Started In</span>
            </div>
            <div>
              <span className="font-playfair text-4xl lg:text-5xl text-[#1F1C18] font-bold block mb-1">10+</span>
              <span className="text-[#5C5852] text-[10px] tracking-widest uppercase font-bold">Craftsmen</span>
            </div>
            <div>
              <span className="font-playfair text-4xl lg:text-5xl text-[#1F1C18] font-bold block mb-1">Pan</span>
              <span className="text-[#5C5852] text-[10px] tracking-widest uppercase font-bold">India Delivery</span>
            </div>
          </div>
          <div className="mt-8 flex items-center gap-4">
             <div className="w-12 h-12 rounded-full border border-[#E8E4DB] bg-white flex items-center justify-center font-playfair font-bold text-lg text-[#1F1C18]">
               G
             </div>
             <div>
               <div className="text-[#1F1C18] font-bold tracking-wide text-sm">Girdhari Singh Rajpurohit</div>
               <div className="text-[#5C5852] font-serif text-xs italic mt-0.5">Founder & Owner</div>
             </div>
          </div>
        </motion.div>

        {/* RIGHT 50% */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative h-full min-h-[500px] flex items-center justify-center"
        >
          {/* Magazine editorial style image block / structure */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4/5 aspect-[3/4] rounded-sm overflow-hidden shadow-[0_20px_40px_rgba(31,28,24,0.1)] border border-[#E8E4DB]">
             <img src="/craftsman_about.png" alt="Master Craftsman working on bespoke wooden award" className="w-full h-full object-cover scale-[1.03] hover:scale-[1.08] transition-transform duration-[3s] ease-out" />
          </div>
          <div className="absolute left-0 bottom-1/4 w-2/3 aspect-[4/3] bg-[#FAF9F6]/90 backdrop-blur-md rounded-sm border border-white shadow-[0_30px_60px_rgba(31,28,24,0.08)] flex items-center justify-center p-8">
             <div className="w-full h-full border border-[#C4A45D]/40 flex flex-col items-center justify-center relative bg-white/60">
               <div className="relative z-10 text-center">
                 <span className="font-playfair text-6xl md:text-7xl text-[#C4A45D] font-bold block mb-2">14+</span>
                 <span className="text-[#1F1C18] text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold">Years Of</span><br/>
                 <span className="text-[#1F1C18] text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold">Experience</span>
               </div>
             </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
