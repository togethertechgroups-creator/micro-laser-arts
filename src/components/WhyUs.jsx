import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Award, Package, Zap, PenTool } from 'lucide-react';
import bgImage from '../assets/whatmmakeus.png';

const WHY_CARDS = [
  { icon: <Award />, title: "14+ Years Experience", desc: "Crafting legacy awards since 2010. Quality you can trust." },
  { icon: <Package />, title: "Trusted Brands", desc: "The premier choice for top-tier universities and corporates." },
  { icon: <Zap />, title: "Laser Precision", desc: "Cutting-edge Fiber & CO2 technology for intricate details." },
  { icon: <PenTool />, title: "Custom Designs", desc: "If you can imagine it, we can forge it in glass or metal." }
];

export default function WhyUs() {
  return (
    <section className="py-24 px-6 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100" 
          style={{ backgroundImage: `url(${bgImage})` }} 
        />
        {/* Light overlay for readability */}
        <div className="absolute inset-0 bg-[#0a0a0a]/50" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-playfair text-[#FAF9F6] font-bold mb-6">Why We're Different</h2>
          <div className="w-24 h-1 bg-[#FFA71A] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CARDS.map((card, idx) => (
            <Tilt key={idx} tiltMaxAngleX={15} tiltMaxAngleY={15} transitionSpeed={1000}>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group h-full bg-[#1F1C18]/60 backdrop-blur-xl border border-[#FAF9F6]/10 p-8 rounded-3xl hover:bg-[#1F1C18]/80 transition-all duration-500 hover:border-[#FFA71A]/30 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(255,167,26,0.05)]"
              >
                <div className="w-14 h-14 mb-6 rounded-2xl bg-[#FFA71A]/10 border border-[#FFA71A]/20 flex items-center justify-center text-[#FFA71A] group-hover:scale-110 group-hover:bg-[#FFA71A]/20 transition-all duration-500">
                  {React.cloneElement(card.icon, { size: 28, strokeWidth: 1.5 })}
                </div>
                <h3 className="text-xl font-bold text-[#FAF9F6] mb-3 group-hover:text-[#FFA71A] transition-colors duration-500">{card.title}</h3>
                <p className="text-[#FAF9F6]/70 text-sm leading-relaxed">{card.desc}</p>
                
                {/* Decorative Line */}
                <div className="mt-8 w-0 group-hover:w-full h-[1px] bg-gradient-to-r from-[#FFA71A]/50 to-[#F2C326]/50 transition-all duration-700" />
              </motion.div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}