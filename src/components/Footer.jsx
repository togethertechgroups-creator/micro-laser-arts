import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#1F1C18] pt-24 pb-12 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          
          {/* BRAND COLUMN */}
          <div className="col-span-1 md:col-span-5 pr-8">
            <div className="flex items-center gap-4 mb-6">
               <div className="w-12 h-12 bg-[#FAF9F6] rounded-full flex items-center justify-center overflow-hidden border border-[#E8E4DB]/20">
                 <img 
                   src="/logo.png" 
                   alt="Micro Laser Art Logo" 
                   className="w-full h-full object-cover mix-blend-multiply scale-[1.15]"
                 />
               </div>
               <span className="font-playfair text-2xl font-bold tracking-[0.15em] uppercase text-[#FAF9F6]">
                 Micro Laser Art
               </span>
            </div>
            <p className="text-[#E8E4DB]/60 text-sm leading-relaxed max-w-sm font-light">
              We make high-quality custom trophies, crystal awards, and corporate gifts for businesses and schools all over India.
            </p>
          </div>

          {/* SITEMAP */}
          <div className="col-span-1 md:col-span-3">
             <h4 className="text-[#FAF9F6] font-bold text-[10px] tracking-[0.2em] uppercase mb-8">
               Quick Links
             </h4>
             <div className="space-y-4">
               {['Products', 'About Us', 'Reviews', 'Contact'].map((item) => {
                 const id = item.split(' ')[0].toLowerCase() === 'reviews' ? 'testimonials' : item.split(' ')[0].toLowerCase();
                 return (
                 <a 
                   key={item}
                   href={`#${id}`}
                   className="block text-[#E8E4DB]/60 text-sm hover:text-[#F2C326] transition-colors"
                 >
                   {item}
                 </a>
               )})}
             </div>
          </div>

          {/* CONNECT */}
          <div className="col-span-1 md:col-span-4">
             <h4 className="text-[#FAF9F6] font-bold text-[10px] tracking-[0.2em] uppercase mb-8">
               Connect
             </h4>
             <div className="space-y-4">
                <a 
                  href="https://wa.me/919381545585?text=Hi%20Micro%20Laser%20Art%20Team,%20I%20have%20a%20quick%20question%20regarding%20your%20products/services.%20Could%20you%20please%20assist%20me?"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#E8E4DB]/60 text-sm hover:text-white transition-colors"
                >
                  WhatsApp Support (Primary)
                </a>
                <a 
                  href="https://wa.me/919380868659?text=Hi%20Micro%20Laser%20Art%20Team,%20I%20have%20a%20quick%20question%20regarding%20your%20products/services.%20Could%20you%20please%20assist%20me?"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#E8E4DB]/60 text-sm hover:text-white transition-colors"
                >
                  WhatsApp Support (Secondary)
                </a>
                <a 
                  href="https://www.justdial.com/Chennai/Micro-Laser-Art-Near-Ratna-Photo-Mount-Road/044PXX44-XX44-120216164213-C1G2_BZDET"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#E8E4DB]/60 text-sm hover:text-[#F2C326] transition-colors"
                >
                  See Reviews on JustDial
                </a>
             </div>
             <div className="mt-8 pt-8 border-t border-[#E8E4DB]/10">
                <p className="text-[#FAF9F6] text-[10px] font-bold tracking-[0.2em]">
                  GSTIN: <span className="font-normal text-[#E8E4DB]/60 ml-2">33AKNPR4811M1ZR</span>
                </p>
             </div>
          </div>
          
        </div>

        {/* BOTTOM METADATA */}
        <div className="border-t border-[#E8E4DB]/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[#E8E4DB]/40 text-[10px] uppercase tracking-[0.2em] font-bold">
          <div className="mb-4 md:mb-0">© 2025 Micro Laser Art. All Rights Reserved.</div>
          <div>Established 2010 — Chennai</div>
        </div>

      </div>
    </footer>
  );
}
