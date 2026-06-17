import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from '../assets/LOGOO.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Products', href: '#products' },
    { name: 'About Us', href: '#about' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled ? 'bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 py-1 shadow-[0_10px_30px_rgba(0,0,0,0.5)]' : 'bg-gradient-to-b from-[#0a0a0a]/90 via-[#0a0a0a]/30 to-transparent py-2'
      }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          {/* LOGO */}
          <a href="#home" className="flex items-center gap-3 group relative">
            <img 
              src={logoImg} 
              alt="Micro Laser Art Logo" 
              className="h-10 md:h-12 lg:h-14 w-auto object-contain scale-[1.6] md:scale-[2] origin-left group-hover:scale-[1.65] md:group-hover:scale-[2.05] transition-transform duration-300"
            />
          </a>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-medium tracking-[0.15em] uppercase text-[#FAF9F6]/80 hover:text-[#FFA71A] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px hover:after:w-full after:transition-all after:duration-300 after:bg-[#FFA71A]"
              >
                {link.name}
              </a>
            ))}
            
            <a
              href="https://wa.me/919381545585?text=Hi%20Micro%20Laser%20Art,%20I'm%20reaching%20out%20from%20your%20website%20for%20a%20professional%20quote.%20I'd%20like%20to%20learn%20more%20about%20your%20premium%20awards%20and%20bespoke%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase flex items-center gap-2 bg-[#FFA71A] text-[#1F1C18] hover:bg-[#F2C326] hover:shadow-[0_0_20px_rgba(255,167,26,0.4)] hover:-translate-y-0.5 transition-all duration-300"
            >
              Get a Quote
            </a>
          </div>

          {/* MOBILE TOGGLE */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#FAF9F6] hover:text-[#FFA71A] transition-colors p-2 focus:outline-none"
            >
              {isOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.3 }}
            className="md:hidden absolute top-full left-0 right-0 bg-[#0a0a0a]/95 backdrop-blur-2xl border-b border-white/10 shadow-2xl"
          >
            <div className="px-8 py-10 flex flex-col gap-8 items-center text-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-[#FAF9F6] text-2xl font-playfair tracking-wide hover:text-[#FFA71A] transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/919381545585?text=Hi%20Micro%20Laser%20Art,%20I'm%20reaching%20out%20from%20your%20website%20for%20a%20professional%20quote.%20I'd%20like%20to%20learn%20more%20about%20your%20premium%20awards%20and%20bespoke%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full max-w-xs bg-[#FFA71A] text-[#1F1C18] px-6 py-4 rounded-full text-sm font-semibold tracking-widest uppercase hover:bg-[#F2C326] transition-all shadow-[0_0_20px_rgba(255,167,26,0.3)]"
              >
                Get a Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
