import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GalleryModal({ isOpen, onClose, images, categoryName }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-8"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-6xl h-full max-h-[90vh] bg-[#FAF9F6] rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[#1F1C18]/10 bg-white">
            <div>
              <p className="text-[#FFA71A] text-[10px] uppercase font-bold tracking-[0.3em] mb-1">Gallery</p>
              <h3 className="font-playfair text-2xl md:text-3xl text-[#1F1C18] font-bold">{categoryName}</h3>
            </div>
            <button
              onClick={onClose}
              className="p-3 rounded-full hover:bg-[#1F1C18]/5 transition-colors group"
              aria-label="Close"
            >
              <svg 
                className="w-6 h-6 text-[#1F1C18] group-hover:rotate-90 transition-transform duration-300" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Image Grid */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {images && images.length > 0 ? (
                images.map((img, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="aspect-square rounded-xl overflow-hidden bg-white border border-[#1F1C18]/5 group relative cursor-zoom-in flex items-center justify-center p-2"
                  >
                    <img
                      src={img}
                      alt={`${categoryName} product ${index + 1}`}
                      className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-[#FFA71A]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-12 text-center text-[#5C5852] font-light italic">
                  No images found for this category.
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 bg-white border-t border-[#1F1C18]/10 text-center">
            <p className="text-[10px] text-[#5C5852] tracking-widest uppercase">
              Micro Laser Arts • Quality Craftsmanship
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
