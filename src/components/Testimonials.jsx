import React from 'react';
import { motion } from 'framer-motion';

const REVIEWS = [
  {
    author: "Ramesh K.",
    location: "School Principal",
    text: "The crystal trophies we ordered were beautiful. The laser etching was very clean and crisp. Our students were extremely happy with the awards."
  },
  {
    author: "Priya S.",
    location: "Corporate Client",
    text: "Great quality trophies delivered exactly on time. We ordered 200 custom pieces for our annual meeting and the finish was perfect."
  },
  {
    author: "Arjun M.",
    location: "Sports Organiser",
    text: "Very reliable and professional service. The sports medals were heavy and felt premium. I highly recommend them for bulk orders."
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 px-6 md:px-12 lg:px-24 bg-[#FAF9F6] relative overflow-hidden">
      
      <div className="absolute left-1/2 -top-1/2 -translate-x-1/2 w-full h-[80vw] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#C4A45D]/5 via-transparent to-transparent opacity-60 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center flex flex-col items-center mb-24"
        >
          <p className="text-[#1F1C18] text-[10px] tracking-[0.3em] font-bold uppercase mb-6">What Our Clients Say</p>
          <div className="flex flex-col items-center justify-center">
            <span className="font-playfair text-[120px] text-[#1F1C18] font-bold leading-none -mb-4 tracking-tighter">
              3.9
              <span className="text-6xl text-[#C4A45D] align-top ml-2">★</span>
            </span>
          </div>
          <p className="text-[#5C5852] text-xs uppercase tracking-[0.2em] font-semibold mt-8">Verified on JustDial</p>
        </motion.div>

        {/* Review Grid */}
        <motion.div 
          variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12"
        >
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 }
              }}
              className="bg-[#F2EFE9] p-12 flex flex-col relative rounded-sm shadow-[0_5px_15px_rgba(31,28,24,0.02)] border border-[#E8E4DB]/50 hover:-translate-y-1 transition-transform duration-500"
            >
              <div className="absolute top-8 left-8 font-playfair text-[80px] text-[#E8E4DB] leading-none opacity-50 select-none">
                "
              </div>
              <p className="text-[#1F1C18] text-base leading-relaxed italic mb-10 flex-1 relative z-10 mt-6 font-light">
                {review.text}
              </p>
              <div className="flex items-center gap-5 mt-auto relative z-10">
                 <div className="w-12 h-12 flex items-center justify-center border border-[#1F1C18]/10 bg-white rounded-full">
                    <span className="font-playfair text-xl text-[#1F1C18] font-bold">{review.author.charAt(0)}</span>
                 </div>
                 <div>
                    <h4 className="text-[#1F1C18] font-bold text-sm tracking-wide">{review.author}</h4>
                    <span className="text-[#5C5852] text-[10px] uppercase tracking-widest font-bold">{review.location}</span>
                 </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badges - refined aesthetic */}
        <div className="flex flex-wrap gap-8 justify-center mt-24 border-t border-[#E8E4DB] pt-12">
          {['GSTIN: 33AKNPR4811M1ZR', '100% QUALITY PROMISE', 'ALL INDIA DELIVERY'].map((badge, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-[#C4A45D] rounded-full"></span>
              <span className="text-[#5C5852] text-[10px] tracking-[0.2em] font-bold uppercase">{badge}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
