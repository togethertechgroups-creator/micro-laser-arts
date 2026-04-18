import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-24 px-6 md:px-12 lg:px-24 bg-[#FAF9F6] relative overflow-hidden">
      
      {/* Aesthetic ambient lighting blobs */}
      <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-gradient-to-bl from-[#C4A45D]/10 to-transparent rounded-full blur-[120px] pointer-events-none -z-0 translate-x-1/4 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-gradient-to-tr from-[#1F1C18]/5 to-transparent rounded-full blur-[100px] pointer-events-none -z-0 -translate-x-1/4 translate-y-1/4" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* LEFT: Text content */}
        <motion.div 
          className="space-y-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-4 px-1 group cursor-default">
            <div className="w-12 h-[1px] bg-[#C4A45D] transition-all group-hover:w-16 duration-500"></div>
            <span className="text-[#C4A45D] text-[10px] uppercase tracking-[0.3em] font-semibold">Premium Trophies & Awards</span>
          </div>

          <h1 className="font-playfair text-6xl md:text-7xl lg:text-[5.5rem] font-bold text-[#1F1C18] leading-[1.05] tracking-tight">
            Crafting <br />
            <span className="relative">
              <span className="relative z-10 italic font-medium text-[#C4A45D]">Excellence.</span>
            </span>
          </h1>
          
          <p className="text-[#5C5852] text-lg md:text-xl font-light font-inter max-w-md leading-relaxed tracking-wide">
            We make high-quality custom trophies and corporate gifts from crystal, wood, and metal. Made in Chennai and trusted across India.
          </p>
          
          {/* CTA Row */}
          <div className="flex flex-wrap gap-6 pt-6">
            <a href="#products"
              className="bg-[#1F1C18] text-[#FAF9F6] px-8 py-4 rounded-full font-semibold text-xs tracking-[0.15em] uppercase hover:bg-[#C4A45D] hover:shadow-[0_15px_30px_rgba(196,164,93,0.25)] hover:-translate-y-1 transition-all duration-500">
              View Our Work
            </a>
            
            <a href="https://wa.me/919381545585?text=Hi%20Micro%20Laser%20Art,%20I'm%20reaching%20out%20from%20your%20website%20to%20discuss%20a%20potential%20requirement.%20Could%20we%20connect?"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact us on WhatsApp"
              className="group flex items-center gap-3 px-2 py-4">
              <div className="w-10 h-10 rounded-full border border-[#E8E4DB] flex items-center justify-center group-hover:border-[#C4A45D] transition-colors duration-500">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#1F1C18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#C4A45D] transition-colors duration-500"/>
                </svg>
              </div>
              <span className="text-[#1F1C18] font-bold text-xs tracking-[0.1em] uppercase group-hover:text-[#C4A45D] transition-colors duration-500">Contact Us</span>
            </a>
          </div>

          <div className="flex items-center gap-4 pt-12 border-t border-[#E8E4DB]/50 max-w-sm">
            <div className="flex -space-x-2">
              {[1,2,3].map((i) => (
                <div key={i} className={`w-8 h-8 rounded-full border-2 border-[#FAF9F6] bg-gradient-to-br from-[#E8E4DB] to-[#D5D0C5] flex items-center justify-center shrink-0 shadow-md z-${4-i}`}>
                  <span className="text-[10px] text-[#5C5852] font-serif italic">★</span>
                </div>
              ))}
            </div>
            <div>
              <div className="flex gap-1 text-[#C4A45D] text-[10px]">★★★★★</div>
              <div className="text-[10px] text-[#5C5852] font-semibold tracking-widest uppercase mt-0.5">14+ Years of Experience</div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT: Visual Content */}
        <motion.div 
          className="hidden lg:flex items-center justify-center relative h-full"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          {/* Photorealistic Hero Image Container */}
          <div className="relative w-full max-w-[500px] aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl border border-[#E8E4DB] shadow-[0_30px_60px_rgba(31,28,24,0.08)]">
            <img 
              src="/premium_hero_trophy.png" 
              alt="Premium Glass and Gold Trophy"
              className="w-full h-full object-cover scale-[1.02] hover:scale-105 transition-transform duration-[2s] ease-out"
            />
            {/* Subtle inner shadow for depth */}
            <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(31,28,24,0.05)] pointer-events-none" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
