import React, { useState } from 'react';

export default function WhatsAppFAB() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Tooltip */}
      <div 
        className={`bg-[#1F1C18] text-[#FAF9F6] px-4 py-2 rounded-sm shadow-[0_10px_20px_rgba(31,28,24,0.15)] text-xs font-bold tracking-[0.1em] uppercase whitespace-nowrap transition-all duration-300 pointer-events-auto border border-[#E8E4DB]/20 ${
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        Message Us
        <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-[#1F1C18] border-b border-r border-[#E8E4DB]/20 transform rotate-45"></div>
      </div>

      {/* FAB */}
      <a
        href="https://wa.me/919381545585?text=Hi%20Micro%20Laser%20Art,%20I'd%20like%20to%20chat%20with%20you%20about%20your%20custom%20awards."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.3)] hover:shadow-[0_15px_40px_rgba(37,211,102,0.4)] transition-all duration-300 hover:-translate-y-1 pointer-events-auto group border-2 border-white"
      >
        <svg 
          width="28" 
          height="28" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="white" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="group-hover:scale-110 transition-transform duration-300"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      </a>
    </div>
  );
}
