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
    <section id="contact" className="py-32 px-6 md:px-12 lg:px-24 bg-[#F2EFE9] border-t border-[#E8E4DB]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* LEFT: Info */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-px bg-[#1F1C18]/30"></span>
            <p className="text-[#1F1C18] text-[10px] tracking-[0.3em] font-bold uppercase">Get in Touch</p>
          </div>
          <h2 className="font-playfair text-5xl md:text-6xl text-[#1F1C18] font-bold mb-12 tracking-tight">
            Contact <br/><span className="text-[#C4A45D] italic font-normal">Our Team.</span>
          </h2>

          <div className="space-y-12 pr-12">
            {[
              { label: 'Shop Location', val: 'Ellis Road, Near Ratna Photo, Mount Road, Chennai – 600002' },
              { label: 'Contact Numbers', val: '+91 93815 45585 / +91 93808 68659' },
              { label: 'Business Hours', val: 'Monday to Saturday, 10:00 AM – 9:30 PM' },
              { label: 'Payment Methods', val: 'Visa, MasterCard, RuPay, Cheque, Cash, UPI' }
            ].map((info, i) => (
              <div key={i} className="group cursor-default border-l-2 border-transparent hover:border-[#C4A45D] pl-4 transition-colors">
                 <div className="text-[#1F1C18] font-bold text-[10px] tracking-[0.2em] uppercase mb-2">
                   {info.label}
                 </div>
                 <div className="text-[#5C5852] font-serif text-lg leading-relaxed">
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
          className="bg-[#FAF9F6] p-10 md:p-14 shadow-[0_30px_60px_rgba(31,28,24,0.05)] border border-[#E8E4DB]/50 rounded-sm relative"
        >
           <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-[#C4A45D]/30 m-4 rounded-tr-3xl pointer-events-none" />
           <div className="absolute bottom-0 left-0 w-24 h-24 border-b border-l border-[#C4A45D]/30 m-4 rounded-bl-3xl pointer-events-none" />

           <div className="mb-10 relative z-10">
             <h3 className="font-playfair text-3xl text-[#1F1C18] font-bold mb-2">Send a Message</h3>
             <p className="text-[#5C5852] text-sm font-light">We will reply to you as soon as possible.</p>
           </div>
           
           <div className="space-y-6 relative z-10">
              <input 
                type="text" 
                placeholder="Your Full Name"
                className="w-full bg-transparent border-b border-[#E8E4DB] text-[#1F1C18] px-0 py-4 text-sm placeholder-[#A19D94] focus:outline-none focus:border-[#1F1C18] transition-colors font-medium"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              
              <input 
                type="tel" 
                placeholder="Phone Number / WhatsApp"
                className="w-full bg-transparent border-b border-[#E8E4DB] text-[#1F1C18] px-0 py-4 text-sm placeholder-[#A19D94] focus:outline-none focus:border-[#1F1C18] transition-colors font-medium"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />

              <div className="relative">
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full bg-transparent border-b border-[#E8E4DB] text-[#1F1C18] px-0 py-4 text-sm focus:outline-none focus:border-[#1F1C18] transition-colors font-medium appearance-none"
                >
                  <option value="" disabled className="text-[#A19D94]">What are you looking for?</option>
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-[#1F1C18] text-xs">
                  ▼
                </div>
              </div>

              <textarea 
                rows="4"
                placeholder="Write your requirements here..."
                className="w-full bg-transparent border-b border-[#E8E4DB] text-[#1F1C18] px-0 py-4 text-sm placeholder-[#A19D94] focus:outline-none focus:border-[#1F1C18] transition-colors font-medium resize-none mt-2"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>

              <button 
                onClick={handleSubmit}
                className="group w-full bg-[#1F1C18] text-[#FAF9F6] py-5 mt-6 flex justify-center items-center gap-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#C4A45D] transition-colors duration-500 rounded-sm"
              >
                Send Message
                <span className="group-hover:translate-x-2 transition-transform duration-500">→</span>
              </button>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
