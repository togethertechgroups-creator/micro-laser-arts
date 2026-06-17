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
    <section id="testimonials" className="py-32 px-6 md:px-12 lg:px-24 bg-[#0a0a0a] relative overflow-hidden">
      
      {/* Background ambient glow */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-full max-w-4xl h-[50vw] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#FFA71A]/10 via-[#0a0a0a]/0 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center flex flex-col items-center mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="w-12 h-[1px] bg-[#FFA71A]"></span>
            <p className="text-[#FFA71A] text-xs tracking-[0.4em] font-bold uppercase">Client Stories</p>
            <span className="w-12 h-[1px] bg-[#FFA71A]"></span>
          </div>
          
          <div className="flex flex-col items-center justify-center relative group">
            <div className="absolute inset-0 bg-[#FFA71A]/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-full" />
            <span className="font-playfair text-[100px] md:text-[140px] text-transparent bg-clip-text bg-gradient-to-b from-[#FAF9F6] to-[#FAF9F6]/50 font-bold leading-none tracking-tighter filter drop-shadow-md">
              4.9
              <span className="text-6xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFA71A] to-[#F2C326] align-top ml-2">★</span>
            </span>
          </div>
          <p className="text-[#FAF9F6]/50 text-xs uppercase tracking-[0.3em] font-bold mt-6">Verified on Google & JustDial</p>
        </motion.div>

        {/* Review Grid */}
        <motion.div 
          variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
        >
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 }
              }}
              className="group bg-[#1F1C18]/40 backdrop-blur-xl p-10 flex flex-col relative rounded-3xl border border-white/5 hover:bg-[#1F1C18]/60 hover:border-[#FFA71A]/30 hover:-translate-y-2 transition-all duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
            >
              <div className="absolute -top-4 -left-2 font-playfair text-[100px] text-[#FFA71A]/10 group-hover:text-[#FFA71A]/20 leading-none select-none transition-colors duration-500">
                "
              </div>
              <p className="text-[#FAF9F6]/80 text-base leading-loose italic mb-10 flex-1 relative z-10 mt-6 font-light">
                {review.text}
              </p>
              
              <div className="h-[1px] w-full bg-gradient-to-r from-white/10 to-transparent mb-6" />
              
              <div className="flex items-center gap-5 mt-auto relative z-10">
                 <div className="w-12 h-12 flex items-center justify-center border border-[#FFA71A]/30 bg-[#FFA71A]/10 rounded-full group-hover:bg-[#FFA71A] group-hover:text-[#1F1C18] transition-colors duration-500">
                    <span className="font-playfair text-xl text-[#FFA71A] group-hover:text-[#1F1C18] font-bold transition-colors duration-500">{review.author.charAt(0)}</span>
                 </div>
                 <div>
                    <h4 className="text-[#FAF9F6] font-bold text-sm tracking-wide">{review.author}</h4>
                    <span className="text-[#FFA71A] text-[10px] uppercase tracking-widest font-bold">{review.location}</span>
                 </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badges */}
        <div className="flex flex-wrap gap-8 justify-center mt-24 border-t border-white/10 pt-12">
          {['GSTIN: 33AKNPR4811M1ZR', '100% QUALITY PROMISE', 'ALL INDIA DELIVERY'].map((badge, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-2 h-2 bg-[#FFA71A] rounded-full shadow-[0_0_10px_rgba(255,167,26,0.8)]" />
              <span className="text-[#FAF9F6]/70 text-[10px] tracking-[0.2em] font-bold uppercase">{badge}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
