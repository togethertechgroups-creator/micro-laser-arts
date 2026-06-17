import React from 'react';
import { motion } from 'framer-motion';
import heroBg from '../assets/herosection.png';

export default function Hero() {
  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center pt-24 px-6 md:px-12 lg:px-24 relative overflow-hidden"
    >
      {/* Enlarged Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.1] lg:scale-[1.25] origin-right pointer-events-none"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Aesthetic ambient lighting blobs */}
      <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-gradient-to-bl from-[#FFA71A]/10 to-transparent rounded-full blur-[120px] pointer-events-none z-0 translate-x-1/4 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-gradient-to-tr from-[#1F1C18]/5 to-transparent rounded-full blur-[100px] pointer-events-none z-0 -translate-x-1/4 translate-y-1/4" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* LEFT: Text content */}
        <motion.div 
          className="space-y-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-4 px-1 group cursor-default">
            <div className="w-12 h-[1px] bg-[#FFA71A] transition-all group-hover:w-16 duration-500"></div>
            <span className="text-[#FFA71A] text-[10px] uppercase tracking-[0.3em] font-semibold">Premium Trophies & Awards</span>
          </div>

          <h1 className="font-playfair text-6xl md:text-7xl lg:text-[5.5rem] font-bold text-[#FAF9F6] leading-[1.05] tracking-tight">
            Crafting <br />
            <span className="relative">
              <span className="relative z-10 italic font-medium text-[#FFA71A]">Excellence.</span>
            </span>
          </h1>
          
          <p className="text-[#FAF9F6]/80 text-lg md:text-xl font-light font-inter max-w-md leading-relaxed tracking-wide">
            We make high-quality custom trophies and corporate gifts from crystal, wood, and metal. Made in Chennai and trusted across India.
          </p>
          
          {/* CTA Row */}
          <div className="flex flex-wrap gap-6 pt-6 items-center">
            <a href="#products"
              className="bg-[#FFA71A] text-[#1F1C18] px-8 h-12 flex items-center justify-center rounded-full font-bold text-xs tracking-[0.15em] uppercase hover:bg-[#F2C326] hover:shadow-[0_15px_30px_rgba(242,195,38,0.25)] hover:-translate-y-1 transition-all duration-500">
              View Our Work
            </a>
            
            <a href="https://wa.me/919381545585?text=Hi%20Micro%20Laser%20Art,%20I'm%20reaching%20out%20from%20your%20website%20to%20discuss%20a%20potential%20requirement.%20Could%20we%20connect?"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact us on WhatsApp"
              className="group flex items-center gap-3 px-2 h-12">
              <div className="w-10 h-10 rounded-full border border-[#FAF9F6]/30 flex items-center justify-center group-hover:border-[#F2C326] transition-colors duration-500">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#FAF9F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#1F1C18] transition-colors duration-500"/>
                </svg>
              </div>
              <span className="text-[#FAF9F6] font-bold text-xs tracking-[0.1em] uppercase group-hover:text-[#F2C326] transition-colors duration-500">Contact Us</span>
            </a>
          </div>

          <div className="flex items-center gap-4 pt-12 border-t border-[#FAF9F6]/20 max-w-sm">
            <div className="flex -space-x-2">
              {[1,2,3].map((i) => (
                <div key={i} className={`w-8 h-8 rounded-full border-2 border-[#1F1C18] bg-gradient-to-br from-[#E8E4DB] to-[#D5D0C5] flex items-center justify-center shrink-0 shadow-md z-${4-i}`}>
                  <span className="text-[10px] text-[#5C5852] font-serif italic">★</span>
                </div>
              ))}
            </div>
            <div>
              <div className="flex gap-1 text-[#FFA71A] text-[10px]">★★★★★</div>
              <div className="text-[10px] text-[#FAF9F6]/80 font-semibold tracking-widest uppercase mt-0.5">14+ Years of Experience</div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
