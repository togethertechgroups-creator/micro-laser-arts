import React from 'react';
import { motion } from 'framer-motion';
import { Award, Package, Zap, PenTool } from 'lucide-react';
import Folder from './Folder';

const WHY_CARDS = [
  {
    icon: <Award strokeWidth={1.5} />,
    title: "14+ Years Experience",
    desc: "Making high-quality awards since 2010. Quality you trust."
  },
  {
    icon: <Package strokeWidth={1.5} />,
    title: "Trusted Brands",
    desc: "The choice for top schools, universities, and companies."
  },
  {
    icon: <Zap strokeWidth={1.5} />,
    title: "Laser Precision",
    desc: "Latest CO2 and Fiber lasers for perfect detailing."
  },
  {
    icon: <PenTool strokeWidth={1.5} />,
    title: "Custom Designs",
    desc: "Need a unique shape? We make completely custom awards."
  }
];

export default function WhyUs() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#F2EFE9] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-[#C4A45D] text-[10px] uppercase tracking-[0.3em] font-bold mb-4">Why Choose Us</p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-[#1F1C18] font-bold">
            What Makes Us Different
          </h2>
        </motion.div>

        {/* Mobile View: Clean Vertical List */}
        <div className="mt-8 md:hidden flex flex-col gap-4">
          {WHY_CARDS.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-[#E8E4DB] shadow-sm flex flex-col gap-4"
            >
              <div className="w-10 h-10 rounded-full border border-[#E8E4DB] flex justify-center items-center text-[#1F1C18] bg-[#FAF9F6]">
                <div className="[&>svg]:w-5 [&>svg]:h-5">
                  {card.icon}
                </div>
              </div>
              <div>
                <h3 className="font-playfair text-xl text-[#1F1C18] font-bold mb-2 leading-tight tracking-tight">{card.title}</h3>
                <div className="h-px w-8 bg-[#C4A45D] mb-3 opacity-40"></div>
                <p className="text-[#5C5852] text-sm leading-relaxed font-light">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Desktop View: Interactive Folder */}
        <div className="hidden md:flex mt-12 h-[750px] w-full max-w-[1400px] mx-auto items-center justify-center rounded-[60px] shadow-[0_40px_100px_rgba(31,28,24,0.05)] border border-[#E8E4DB] bg-[#FAF9F6] relative overflow-hidden">
           <Folder 
             size={1} 
             color="#C4A45D" 
             className="cursor-pointer"
             items={WHY_CARDS.map((card, idx) => (
                <div key={idx} className="w-full h-full flex flex-col p-8 pt-12 justify-start bg-white">
                  <div className="w-12 h-12 mb-8 rounded-full border border-[#E8E4DB] flex justify-center items-center text-[#1F1C18] bg-[#FAF9F6] [&>svg]:w-6 [&>svg]:h-6">
                    {card.icon}
                  </div>
                  <h3 className="font-playfair text-2xl text-[#1F1C18] font-bold mb-4 leading-tight tracking-tight text-left">{card.title}</h3>
                  <div className="h-px w-10 bg-[#C4A45D] mb-4 opacity-40"></div>
                  <p className="text-[#5C5852] text-sm leading-relaxed font-light text-left pr-4">
                    {card.desc}
                  </p>
                </div>
             ))}
           />
           
           <div className="absolute bottom-16 left-0 right-0 text-center pointer-events-none">
             <p className="text-[#C4A45D] font-inter text-[10px] tracking-[0.5em] uppercase font-bold animate-pulse">Click the Folder to Explode</p>
           </div>
        </div>
      </div>
    </section>
  );
}
