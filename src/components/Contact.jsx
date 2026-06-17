import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    category: '',
    message: ''
  });

  const categories = [
    "Crystal Trophies", "Wooden Trophies", "Brass Trophies", "Metal Trophies", 
    "Acrylic Trophies", "Sports Trophies", "Medals", "Momentos", "Corporate Gifts"
  ];

  const handleSubmit = () => {
    if (!formData.name || !formData.phone) {
      alert("Please enter at least your name and phone number.");
      return;
    }
    const txt = `Hi, I am reaching out to Micro Laser Art.%0A%0AName: ${formData.name}%0AInterest: ${formData.category || 'Trophies'}%0A%0A${formData.message}%0A%0AContact Number: ${formData.phone}`;
    window.open(`https://wa.me/919381545585?text=${txt}`, '_blank');
  };

  return (
    <section id="contact" className="py-32 px-6 md:px-12 lg:px-24 bg-[#0a0a0a] relative overflow-hidden">
      
      {/* Decorative background shapes */}
      <div className="absolute right-0 bottom-0 w-[600px] h-[600px] bg-[#FFA71A]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute left-[-10%] top-[20%] w-[400px] h-[400px] bg-[#F2C326]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
        
        {/* LEFT: Info */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="w-12 h-[1px] bg-[#FFA71A]"></span>
            <p className="text-[#FFA71A] text-xs tracking-[0.4em] font-bold uppercase">Get in Touch</p>
          </div>
          <h2 className="font-playfair text-5xl md:text-7xl text-[#FAF9F6] font-bold mb-12 tracking-tight leading-[1.1]">
            Contact <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFA71A] to-[#F2C326] italic font-medium">Our Team.</span>
          </h2>

          <div className="space-y-12 pr-12 relative">
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-white/10" />
            
            {[
              { label: 'Shop Location', val: 'Ellis Road, Near Ratna Photo, Mount Road, Chennai – 600002' },
              { label: 'Contact Numbers', val: '+91 93815 45585 / +91 93808 68659' },
              { label: 'Business Hours', val: 'Monday to Saturday, 10:00 AM – 9:30 PM' },
              { label: 'Payment Methods', val: 'Visa, MasterCard, RuPay, Cheque, Cash, UPI' }
            ].map((info, i) => (
              <div key={i} className="group cursor-default relative pl-8 transition-colors">
                 <div className="absolute left-[-2px] top-2 w-[5px] h-[5px] rounded-full bg-white/20 group-hover:bg-[#FFA71A] group-hover:scale-150 transition-all duration-300 shadow-[0_0_10px_rgba(255,167,26,0)] group-hover:shadow-[0_0_10px_rgba(255,167,26,0.8)]" />
                 
                 <div className="text-[#FFA71A] font-bold text-[10px] tracking-[0.2em] uppercase mb-2">
                   {info.label}
                 </div>
                 <div className="text-[#FAF9F6]/80 font-serif text-lg leading-relaxed group-hover:text-[#FAF9F6] transition-colors">
                   {info.val}
                 </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT: Form */}
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-[#1F1C18]/60 backdrop-blur-2xl p-10 md:p-14 shadow-[0_40px_80px_rgba(0,0,0,0.6)] border border-white/10 rounded-3xl relative overflow-hidden group"
        >
           {/* Corner accents */}
           <div className="absolute top-0 right-0 w-32 h-32 border-t border-r border-[#FFA71A]/20 m-6 rounded-tr-[40px] pointer-events-none transition-colors duration-500 group-hover:border-[#FFA71A]/50" />
           <div className="absolute bottom-0 left-0 w-32 h-32 border-b border-l border-[#FFA71A]/20 m-6 rounded-bl-[40px] pointer-events-none transition-colors duration-500 group-hover:border-[#FFA71A]/50" />

           <div className="mb-12 relative z-10">
             <h3 className="font-playfair text-3xl md:text-4xl text-[#FAF9F6] font-bold mb-3">Send a Message</h3>
             <p className="text-[#FAF9F6]/60 text-sm font-light">We will reply to you as soon as possible.</p>
           </div>
           
           <div className="space-y-8 relative z-10">
              <input 
                type="text" 
                placeholder="Your Full Name"
                className="w-full bg-transparent border-b border-white/20 text-[#FAF9F6] px-0 py-4 text-sm placeholder-white/30 focus:outline-none focus:border-[#FFA71A] focus:bg-white/5 transition-all font-medium"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              
              <input 
                type="tel" 
                placeholder="Phone Number / WhatsApp"
                className="w-full bg-transparent border-b border-white/20 text-[#FAF9F6] px-0 py-4 text-sm placeholder-white/30 focus:outline-none focus:border-[#FFA71A] focus:bg-white/5 transition-all font-medium"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />

              <div className="relative">
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full bg-transparent border-b border-white/20 text-[#FAF9F6] px-0 py-4 text-sm focus:outline-none focus:border-[#FFA71A] focus:bg-[#1F1C18] transition-all font-medium appearance-none"
                >
                  <option value="" disabled className="text-white/30 bg-[#1F1C18]">What are you looking for?</option>
                  {categories.map(c => <option key={c} value={c} className="bg-[#1F1C18] text-[#FAF9F6] py-2">{c}</option>)}
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-[#FFA71A] text-xs">
                  ▼
                </div>
              </div>

              <textarea 
                rows="4"
                placeholder="Write your requirements here..."
                className="w-full bg-transparent border-b border-white/20 text-[#FAF9F6] px-0 py-4 text-sm placeholder-white/30 focus:outline-none focus:border-[#FFA71A] focus:bg-white/5 transition-all font-medium resize-none mt-2"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>

              <button 
                onClick={handleSubmit}
                className="group/btn w-full bg-[#FFA71A] text-[#1F1C18] py-5 mt-8 flex justify-center items-center gap-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#F2C326] hover:shadow-[0_0_20px_rgba(255,167,26,0.4)] transition-all duration-500 rounded-lg"
              >
                Send Message
                <span className="group-hover/btn:translate-x-2 transition-transform duration-500">→</span>
              </button>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
