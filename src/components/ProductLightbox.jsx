import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';

export default function ProductLightbox({ 
  isOpen, 
  onClose, 
  product, 
  onPrev, 
  onNext, 
  hasPrev, 
  hasNext 
}) {
  
  // Handle keyboard events (ESC to close, arrows to navigate)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext) onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext, hasPrev, hasNext]);

  // Prevent scroll when lightbox is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || !product) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-6"
      >
        {/* Close Button (Top Right) */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-[110] p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-[#FAF9F6] transition-all duration-300 group"
          aria-label="Close Lightbox"
        >
          <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
        </button>

        {/* Outer Container */}
        <div className="relative w-full max-w-6xl h-full max-h-[85vh] flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 mt-12 lg:mt-0">
          
          {/* LEFT: Image Viewer */}
          <div className="relative flex-1 w-full h-[50vh] lg:h-full flex items-center justify-center bg-white/[0.02] border border-white/5 rounded-2xl p-4 md:p-8 overflow-hidden group/image">
            
            {/* Previous Button */}
            {hasPrev && (
              <button
                onClick={onPrev}
                className="absolute left-4 z-10 p-3 rounded-full bg-black/60 border border-white/5 hover:border-white/20 text-white/70 hover:text-white transition-all opacity-0 group-hover/image:opacity-100 focus:opacity-100"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Main Image */}
            <motion.img
              key={product.image}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              src={product.image}
              alt={product.name}
              className="max-w-full max-h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            />

            {/* Next Button */}
            {hasNext && (
              <button
                onClick={onNext}
                className="absolute right-4 z-10 p-3 rounded-full bg-black/60 border border-white/5 hover:border-white/20 text-white/70 hover:text-white transition-all opacity-0 group-hover/image:opacity-100 focus:opacity-100"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* RIGHT: Product Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="w-full lg:w-[350px] shrink-0 text-left flex flex-col justify-between self-stretch lg:py-6"
          >
            <div className="space-y-6">
              {/* Product Header */}
              <div>
                <span className="text-[#FFA71A] font-mono text-xs uppercase tracking-widest block mb-2">
                  Code: {product.code}
                </span>
                <h3 className="font-playfair text-3xl md:text-4xl text-[#FAF9F6] font-bold leading-tight">
                  {product.name}
                </h3>
                <span className="inline-block mt-3 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest bg-white/5 text-[#FAF9F6]/80 border border-white/10">
                  {product.category}
                </span>
              </div>

              {/* Description */}
              <div className="space-y-2 border-t border-white/10 pt-6">
                <h4 className="text-xs uppercase tracking-wider text-[#FAF9F6]/50 font-bold">Product Details</h4>
                <p className="text-[#FAF9F6]/70 font-light text-sm leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-white/10 mt-6 lg:mt-0">
              <a
                href={`https://wa.me/919381545585?text=${encodeURIComponent(product.whatsappMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 rounded-full bg-[#FFA71A] text-[#1F1C18] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-[#F2C326] transition-all hover:shadow-[0_10px_25px_rgba(255,167,26,0.3)] hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                Enquire via WhatsApp
              </a>
              <p className="text-[10px] text-center text-[#FAF9F6]/40 mt-3 tracking-wide">
                Reference Code: {product.code} • Handcrafted Quality
              </p>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
