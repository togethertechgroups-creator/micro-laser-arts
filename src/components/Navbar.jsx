import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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
        isScrolled ? 'bg-[#FAF9F6]/90 backdrop-blur-lg border-b border-[#E8E4DB] py-4 shadow-[0_4px_30px_rgba(31,28,24,0.03)]' : 'bg-transparent py-8'
      }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          {/* LOGO */}
          <a href="#home" className="flex items-center gap-3 group">
            <img 
              src="/logo.png" 
              alt="Micro Laser Art Logo" 
              className="w-10 h-10 object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
            />
            <span className="font-playfair text-xl font-bold tracking-[0.2em] uppercase text-[#1F1C18]">
              Micro Laser Art
            </span>
          </a>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[#5C5852] text-xs font-medium tracking-[0.15em] uppercase hover:text-[#C4A45D] transition-all duration-300 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-[#C4A45D] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
            
            <a
              href="https://wa.me/919381545585?text=Hi%20Micro%20Laser%20Art,%20I'm%20reaching%20out%20from%20your%20website%20for%20a%20professional%20quote.%20I'd%20like%20to%20learn%20more%20about%20your%20premium%20awards%20and%20bespoke%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1F1C18] text-[#FAF9F6] px-6 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase flex items-center gap-2 hover:bg-[#C4A45D] hover:shadow-[0_10px_20px_rgba(196,164,93,0.2)] hover:-translate-y-0.5 transition-all duration-300"
            >
              Get a Quote
            </a>
          </div>

          {/* MOBILE TOGGLE */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#1F1C18] hover:text-[#C4A45D] transition-colors p-2 focus:outline-none"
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
            className="md:hidden absolute top-full left-0 right-0 bg-[#FAF9F6]/95 backdrop-blur-xl border-b border-[#E8E4DB] shadow-2xl"
          >
            <div className="px-8 py-10 flex flex-col gap-8 items-center text-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-[#1F1C18] text-2xl font-playfair tracking-wide hover:text-[#C4A45D] transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/919381545585?text=Hi%20Micro%20Laser%20Art,%20I'm%20reaching%20out%20from%20your%20website%20for%20a%20professional%20quote.%20I'd%20like%20to%20learn%20more%20about%20your%20premium%20awards%20and%20bespoke%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full max-w-xs bg-[#1F1C18] text-[#FAF9F6] px-6 py-4 rounded-full text-sm font-semibold tracking-widest uppercase hover:bg-[#C4A45D] transition-colors shadow-lg"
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
