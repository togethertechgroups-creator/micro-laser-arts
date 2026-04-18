import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import MagicBento from './MagicBento';
import GalleryModal from './GalleryModal';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [galleryState, setGalleryState] = useState({ isOpen: false, images: [], category: "" });

  const categories = ["All", ...new Set(products.map(p => p.category))];
  
  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const openGallery = (images, category) => {
    setGalleryState({ isOpen: true, images, category });
  };

  const closeGallery = () => {
    setGalleryState(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <section id="products" className="py-32 px-6 md:px-12 lg:px-24 bg-[#F2EFE9] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-px bg-[#1F1C18]/30"></span>
            <p className="text-[#1F1C18] text-[10px] tracking-[0.3em] font-bold uppercase">Our Products</p>
            <span className="w-6 h-px bg-[#1F1C18]/30"></span>
          </div>
          <h2 className="font-playfair text-5xl md:text-6xl lg:text-7xl text-[#1F1C18] font-bold text-center mb-16 tracking-tight">
            The Collection
          </h2>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex gap-4 flex-wrap justify-center mb-20 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={
                activeCategory === cat
                  ? "px-6 py-2 border-b-2 border-[#1F1C18] text-[#1F1C18] font-bold text-xs tracking-widest uppercase transition-colors"
                  : "px-6 py-2 border-b-2 border-transparent text-[#5C5852] font-semibold text-xs tracking-widest uppercase hover:text-[#C4A45D] transition-colors"
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Magic Bento Products Grid */}
        <div className="mt-8">
           <MagicBento 
             cards={filteredProducts.map(p => ({
               ...p,
               title: p.name,
               label: p.category
             }))}
             onGalleryClick={openGallery}
             enableTilt={true}
             enableMagnetism={true}
             enableStars={true}
             clickEffect={true}
           />
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-24 text-[#5C5852] font-inter font-light">
            No items available in this category.
          </div>
        )}

      </div>

      <GalleryModal 
        isOpen={galleryState.isOpen}
        onClose={closeGallery}
        images={galleryState.images}
        categoryName={galleryState.category}
      />
    </section>
  );
}
