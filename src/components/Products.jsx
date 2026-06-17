import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import MagicBento from './MagicBento';
import GalleryModal from './GalleryModal';
import bgImage from '../assets/collectioncards.png';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [galleryState, setGalleryState] = useState({ isOpen: false, images: [], category: "" });

  const categories = ["All", ...new Set(products.map(p => p.category))];
  
  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="relative min-h-screen py-24 overflow-hidden bg-[#0a0a0a]">
      
      {/* 1. BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100" 
          style={{ backgroundImage: `url(${bgImage})` }} 
        />
        {/* Light overlay to ensure text remains readable */}
        <div className="absolute inset-0 bg-[#0a0a0a]/30" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header with Luxury Typography */}
        <motion.div className="text-center mb-20 space-y-4">
          <h2 className="font-serif text-6xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 font-bold tracking-tighter">
            The Collection
          </h2>
          <p className="text-[#D4AF37] tracking-[0.5em] uppercase text-xs">Excellence Curated</p>
        </motion.div>

        {/* Floating Filter Tabs */}
        <div className="flex gap-4 flex-wrap justify-center mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full border text-xs uppercase tracking-widest transition-all duration-500 ${
                activeCategory === cat
                  ? "bg-[#D4AF37] text-black border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                  : "bg-transparent text-white border-white/20 hover:border-[#D4AF37]/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Animated Bento Grid */}
        <motion.div 
          layout
          className="grid gap-6"
        >
          <AnimatePresence mode="popLayout">
            <MagicBento 
              key={activeCategory} // Force re-render on category change
              cards={filteredProducts.map(p => ({ ...p, title: p.name, label: p.category }))}
              onGalleryClick={(images, cat) => setGalleryState({ isOpen: true, images, category: cat })}
              enableTilt={true}
              enableMagnetism={true}
            />
          </AnimatePresence>
        </motion.div>
      </div>

      <GalleryModal 
        isOpen={galleryState.isOpen}
        onClose={() => setGalleryState(prev => ({ ...prev, isOpen: false }))}
        images={galleryState.images}
        categoryName={galleryState.category}
      />
    </section>
  );
}