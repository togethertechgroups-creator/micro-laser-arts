import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products, allProductsList } from '../data/products';
import ProductLightbox from './ProductLightbox';
import { ArrowLeft, MessageSquare } from 'lucide-react';
import Tilt from 'react-parallax-tilt';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxState, setLightboxState] = useState({ isOpen: false, productIndex: -1, productsList: [] });

  const categories = ["All", ...products.map(p => p.category)];

  // Get active products based on category
  const activeProducts = useMemo(() => {
    if (activeCategory === "All") {
      // For "All" category, showcase a featured selection of individual products
      // We will take the first 3 products from each category
      const featured = [];
      products.forEach(cat => {
        const catProducts = allProductsList.filter(p => p.category === cat.category);
        featured.push(...catProducts.slice(0, 3));
      });
      return featured;
    } else {
      return allProductsList.filter(p => p.category === activeCategory);
    }
  }, [activeCategory]);

  const handleProductClick = (product, index) => {
    setLightboxState({
      isOpen: true,
      productIndex: index,
      productsList: activeProducts
    });
  };

  const handlePrevProduct = () => {
    setLightboxState(prev => {
      const newIndex = prev.productIndex > 0 ? prev.productIndex - 1 : prev.productIndex;
      return { ...prev, productIndex: newIndex };
    });
  };

  const handleNextProduct = () => {
    setLightboxState(prev => {
      const newIndex = prev.productIndex < prev.productsList.length - 1 ? prev.productIndex + 1 : prev.productIndex;
      return { ...prev, productIndex: newIndex };
    });
  };

  const currentLightboxProduct = lightboxState.isOpen ? lightboxState.productsList[lightboxState.productIndex] : null;

  return (
    <section id="products" className="relative min-h-screen py-28 overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#13110e] to-[#0a0a0a] text-[#FAF9F6]">
      
      {/* 1. CUSTOM STYLE DEFS FOR LUXURY EFFECTS */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float-blob-1 {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(35px, -60px) scale(1.08); }
          66% { transform: translate(-25px, 25px) scale(0.92); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes float-blob-2 {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-50px, 50px) scale(1.15); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes laser-sweep {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 0.7; }
          90% { opacity: 0.7; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-float-1 {
          animation: float-blob-1 16s infinite ease-in-out;
        }
        .animate-float-2 {
          animation: float-blob-2 20s infinite ease-in-out;
        }
        .luxury-dots {
          background-image: radial-gradient(rgba(255, 167, 26, 0.08) 1.5px, transparent 1.5px);
          background-size: 24px 24px;
        }
        .laser-grid {
          background-image: 
            linear-gradient(to right, rgba(255, 167, 26, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 167, 26, 0.03) 1px, transparent 1px);
          background-size: 40px 40px;
        }
        .laser-line {
          position: absolute;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, rgba(255, 167, 26, 0.8) 50%, rgba(242, 195, 38, 0.8) 60%, transparent 100%);
          box-shadow: 0 0 15px 3px rgba(255, 167, 26, 0.5);
          animation: laser-sweep 10s linear infinite;
          pointer-events: none;
          z-index: 1;
        }
        .brass-plate {
          background: linear-gradient(135deg, #f5d061 0%, #e6b325 30%, #b8860b 70%, #f5d061 100%);
          border: 1px solid rgba(255, 255, 255, 0.25);
          box-shadow: 
            inset 0 1px 0 rgba(255, 255, 255, 0.4), 
            0 3px 6px rgba(0, 0, 0, 0.4);
          text-shadow: 0 1px 0 rgba(255, 255, 255, 0.3);
        }
        .shine-sweep {
          position: relative;
          overflow: hidden;
        }
        .shine-sweep::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -60%;
          width: 30%;
          height: 200%;
          background: linear-gradient(
            to right,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.2) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          transform: rotate(25deg);
          transition: none;
          pointer-events: none;
        }
        .shine-sweep:hover::after {
          left: 120%;
          transition: all 0.9s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}} />

      {/* 2. TEXTURED AND LAYERED BACKGROUND ELEMENTS */}
      {/* Laser line sweep animation */}
      <div className="laser-line" />

      {/* Delicate dot matrix overlay */}
      <div className="absolute inset-0 luxury-dots opacity-70 pointer-events-none z-0" />
      
      {/* Laser grid layout overlay */}
      <div className="absolute inset-0 laser-grid opacity-60 pointer-events-none z-0" />
      
      {/* Drifting subtle warm-amber glowing backdrops */}
      <div className="absolute top-[15%] left-[-5%] w-[600px] h-[600px] bg-[#FFA71A]/8 rounded-full blur-[140px] pointer-events-none z-0 animate-float-1" />
      <div className="absolute bottom-[20%] right-[-5%] w-[700px] h-[700px] bg-[#D4AF37]/6 rounded-full blur-[160px] pointer-events-none z-0 animate-float-2" />
      
      {/* Accent frame lines representing lookbook aesthetics */}
      <div className="absolute left-8 top-12 bottom-12 w-px bg-white/5 hidden xl:block z-0" />
      <div className="absolute right-8 top-12 bottom-12 w-px bg-white/5 hidden xl:block z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header with Luxury Minimal Typography and accent gold lines */}
        <div className="text-center mb-16 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFA71A] shadow-[0_0_8px_#FFA71A]" />
            <p className="text-[#FFA71A] tracking-[0.5em] uppercase text-[10px] font-bold">Bespoke Collection</p>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFA71A] shadow-[0_0_8px_#FFA71A]" />
          </div>
          <h2 className="font-playfair text-5xl md:text-7xl font-bold tracking-tight text-[#FAF9F6] relative inline-block">
            Our Creations
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="w-12 h-px bg-[#FFA71A]/30" />
            <div className="w-2.5 h-2.5 border border-[#FFA71A] rotate-45 bg-[#0a0a0a]" />
            <div className="w-12 h-px bg-[#FFA71A]/30" />
          </div>
        </div>

        {/* Premium Filter Tabs */}
        <div className="flex gap-3 flex-wrap justify-center mb-16 max-w-4xl mx-auto border-b border-white/10 pb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 border ${
                activeCategory === cat
                  ? "bg-[#FFA71A] text-[#1c1815] border-[#FFA71A] shadow-[0_0_15px_rgba(255,167,26,0.3)]"
                  : "bg-[#161310] text-[#FAF9F6]/75 hover:text-[#FAF9F6] border-[#FFA71A]/20 hover:border-[#FFA71A]/50 hover:bg-[#1f1a16] shadow-[0_2px_8px_rgba(0,0,0,0.2)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeCategory === "All" ? (
            <motion.div
              key="all-categories-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-24"
            >
              {/* 1. Category Selector Cards Grid */}
              <div className="space-y-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <h3 className="font-playfair text-2xl font-bold text-[#FAF9F6] tracking-tight">Browse by Category</h3>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#FAF9F6]/40 font-semibold">{products.length} categories</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products.map((cat, idx) => (
                    <motion.div
                      key={cat.category}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => setActiveCategory(cat.category)}
                      className="h-[370px]"
                    >
                      <Tilt
                        tiltMaxAngleX={8}
                        tiltMaxAngleY={8}
                        scale={1.02}
                        transitionSpeed={1200}
                        glareEnable={true}
                        glareMaxOpacity={0.12}
                        glareColor="#ffffff"
                        glarePosition="all"
                        className="h-full"
                      >
                        <div className="group cursor-pointer bg-gradient-to-br from-[#1c1815]/95 to-[#120f0d]/98 border border-[#FFA71A]/15 hover:border-[#FFA71A]/40 rounded-2xl p-6 transition-all duration-500 flex flex-col justify-between h-full relative overflow-hidden shine-sweep shadow-[0_15px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_25px_50px_rgba(255,167,26,0.1)]">
                          {/* Inner dashed luxury border */}
                          <div className="absolute inset-2 border border-dashed border-[#FFA71A]/15 group-hover:border-[#FFA71A]/35 rounded-[12px] pointer-events-none transition-colors duration-500" />
                          
                          {/* Brass corner brackets */}
                          <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t border-l border-[#FFA71A]/30 group-hover:border-[#FFA71A]/75 pointer-events-none transition-colors duration-300" />
                          <div className="absolute top-4 right-4 w-3.5 h-3.5 border-t border-r border-[#FFA71A]/30 group-hover:border-[#FFA71A]/75 pointer-events-none transition-colors duration-300" />
                          <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b border-l border-[#FFA71A]/30 group-hover:border-[#FFA71A]/75 pointer-events-none transition-colors duration-300" />
                          <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b border-r border-[#FFA71A]/30 group-hover:border-[#FFA71A]/75 pointer-events-none transition-colors duration-300" />

                          {/* Recessed Frame for Category Cover */}
                          <div className="w-full h-44 overflow-hidden rounded-xl bg-gradient-to-b from-[#181512] to-[#25201b] shadow-[inset_0_4px_12px_rgba(0,0,0,0.6)] flex items-center justify-center p-4 border border-[#FFA71A]/10 group-hover:border-[#FFA71A]/20 transition-all duration-500 relative z-10">
                            <img 
                              src={cat.image} 
                              alt={cat.category} 
                              className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-105 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
                              loading="lazy"
                            />
                          </div>
                          
                          <div className="mt-5 flex-grow flex flex-col justify-between relative z-10">
                            <div>
                              <h4 className="font-playfair text-xl font-bold text-[#FAF9F6] group-hover:text-[#FFA71A] transition-colors duration-300">
                                {cat.category}
                              </h4>
                              <p className="text-[#FAF9F6]/60 text-xs font-light mt-1.5 line-clamp-2 leading-relaxed font-inter">
                                {cat.description}
                              </p>
                            </div>
                            
                            <div className="mt-4 text-[10px] tracking-widest uppercase font-bold text-[#FFA71A] flex items-center gap-1.5 group-hover:gap-2.5 transition-all duration-300">
                              Explore Collection
                              <span className="transition-transform group-hover:translate-x-1">→</span>
                            </div>
                          </div>
                        </div>
                      </Tilt>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* 2. Featured Showcase section */}
              <div className="space-y-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <h3 className="font-playfair text-2xl font-bold text-[#FAF9F6] tracking-tight">Featured Showcase</h3>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#FAF9F6]/40 font-semibold">Stunning designs</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  {activeProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      onClick={() => handleProductClick(product, index)}
                      className="h-[390px]"
                    >
                      <Tilt
                        tiltMaxAngleX={8}
                        tiltMaxAngleY={8}
                        scale={1.02}
                        transitionSpeed={1200}
                        glareEnable={true}
                        glareMaxOpacity={0.12}
                        glareColor="#ffffff"
                        glarePosition="all"
                        className="h-full"
                      >
                        <div className="group cursor-pointer bg-gradient-to-br from-[#1c1815]/95 to-[#120f0d]/98 border border-[#FFA71A]/15 hover:border-[#FFA71A]/40 rounded-2xl p-4 transition-all duration-500 flex flex-col justify-between h-full relative overflow-hidden shine-sweep shadow-[0_15px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_25px_50px_rgba(255,167,26,0.1)]">
                          {/* Inner dashed luxury border */}
                          <div className="absolute inset-1.5 border border-dashed border-[#FFA71A]/15 group-hover:border-[#FFA71A]/35 rounded-[14px] pointer-events-none transition-colors duration-500" />
                          
                          {/* Brass corner brackets */}
                          <div className="absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-[#FFA71A]/30 group-hover:border-[#FFA71A]/75 pointer-events-none transition-colors duration-300" />
                          <div className="absolute top-3 right-3 w-2.5 h-2.5 border-t border-r border-[#FFA71A]/30 group-hover:border-[#FFA71A]/75 pointer-events-none transition-colors duration-300" />
                          <div className="absolute bottom-3 left-3 w-2.5 h-2.5 border-b border-l border-[#FFA71A]/30 group-hover:border-[#FFA71A]/75 pointer-events-none transition-colors duration-300" />
                          <div className="absolute bottom-3 right-3 w-2.5 h-2.5 border-b border-r border-[#FFA71A]/30 group-hover:border-[#FFA71A]/75 pointer-events-none transition-colors duration-300" />

                          {/* Recessed Frame for Product Cover */}
                          <div className="w-full h-48 overflow-hidden rounded-xl bg-gradient-to-b from-[#181512] to-[#25201b] shadow-[inset_0_4px_12px_rgba(0,0,0,0.6)] flex items-center justify-center p-6 border border-[#FFA71A]/10 group-hover:border-[#FFA71A]/20 transition-all duration-500 relative z-10">
                            <img 
                              src={product.image} 
                              alt={product.name} 
                              className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-105 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
                              loading="lazy"
                            />
                            {/* Brass Plated Serial Badge */}
                            <div className="absolute top-3 left-3 px-2.5 py-1 rounded text-[8px] uppercase tracking-widest font-mono font-extrabold brass-plate text-[#1A1714] border border-[#d4af37]/50 shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                              {product.code}
                            </div>
                          </div>
                          
                          <div className="mt-4 flex-grow flex flex-col justify-between relative z-10">
                            <div>
                              <span className="text-[9px] uppercase tracking-[0.2em] font-mono text-[#FFA71A] block mb-1">
                                {product.category}
                              </span>
                              <h4 className="font-playfair text-base font-bold text-[#FAF9F6] group-hover:text-[#FFA71A] transition-colors duration-300 line-clamp-1">
                                {product.name}
                              </h4>
                            </div>
                            
                            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                              <span className="text-[9px] uppercase font-bold tracking-widest text-[#FAF9F6]/60 group-hover:text-[#FFA71A] transition-colors flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FFA71A] shadow-[0_0_8px_#FFA71A]" />
                                View Details
                              </span>
                              <a
                                href={`https://wa.me/919381545585?text=${encodeURIComponent(product.whatsappMsg)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="p-2.5 rounded-full bg-[#1c1815] border border-[#FFA71A]/20 hover:bg-[#FFA71A] hover:text-[#1c1815] text-[#FFA71A] hover:border-[#FFA71A] transition-all hover:scale-110 shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
                                title="Quick WhatsApp Enquiry"
                              >
                                <MessageSquare className="w-3.5 h-3.5 fill-current" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </Tilt>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="category-products-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {/* Category Header Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setActiveCategory("All")}
                    className="p-2 rounded-full hover:bg-white/5 border border-white/10 hover:border-white/20 text-[#FAF9F6]/60 hover:text-[#FAF9F6] transition-all duration-300"
                    title="Back to all categories"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div>
                    <h3 className="font-playfair text-3xl font-bold text-[#FAF9F6] tracking-tight">{activeCategory}</h3>
                    <p className="text-xs text-[#FAF9F6]/50 mt-1 font-light leading-relaxed font-inter">
                      {products.find(p => p.category === activeCategory)?.description}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#FAF9F6]/50 shrink-0 font-semibold font-inter">
                  {activeProducts.length} items available
                </span>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {activeProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.02 }}
                    onClick={() => handleProductClick(product, index)}
                    className="h-[390px]"
                  >
                    <Tilt
                      tiltMaxAngleX={8}
                      tiltMaxAngleY={8}
                      scale={1.02}
                      transitionSpeed={1200}
                      glareEnable={true}
                      glareMaxOpacity={0.12}
                      glareColor="#ffffff"
                      glarePosition="all"
                      className="h-full"
                    >
                      <div className="group cursor-pointer bg-gradient-to-br from-[#1c1815]/95 to-[#120f0d]/98 border border-[#FFA71A]/15 hover:border-[#FFA71A]/40 rounded-2xl p-4 transition-all duration-500 flex flex-col justify-between h-full relative overflow-hidden shine-sweep shadow-[0_15px_35px_rgba(0,0,0,0.6)]">
                        {/* Inner dashed luxury border */}
                        <div className="absolute inset-1.5 border border-dashed border-[#FFA71A]/15 group-hover:border-[#FFA71A]/35 rounded-[14px] pointer-events-none transition-colors duration-500" />
                        
                        {/* Brass corner brackets */}
                        <div className="absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-[#FFA71A]/30 group-hover:border-[#FFA71A]/75 pointer-events-none transition-colors duration-300" />
                        <div className="absolute top-3 right-3 w-2.5 h-2.5 border-t border-r border-[#FFA71A]/30 group-hover:border-[#FFA71A]/75 pointer-events-none transition-colors duration-300" />
                        <div className="absolute bottom-3 left-3 w-2.5 h-2.5 border-b border-l border-[#FFA71A]/30 group-hover:border-[#FFA71A]/75 pointer-events-none transition-colors duration-300" />
                        <div className="absolute bottom-3 right-3 w-2.5 h-2.5 border-b border-r border-[#FFA71A]/30 group-hover:border-[#FFA71A]/75 pointer-events-none transition-colors duration-300" />

                        {/* Recessed Frame for Product Cover */}
                        <div className="w-full h-48 overflow-hidden rounded-xl bg-gradient-to-b from-[#181512] to-[#25201b] shadow-[inset_0_4px_12px_rgba(0,0,0,0.6)] flex items-center justify-center p-6 border border-[#FFA71A]/10 group-hover:border-[#FFA71A]/20 transition-all duration-500 relative z-10">
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-105 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
                            loading="lazy"
                          />
                          {/* Brass Plated Serial Badge */}
                          <div className="absolute top-3 left-3 px-2.5 py-1 rounded text-[8px] uppercase tracking-widest font-mono font-extrabold brass-plate text-[#1A1714] border border-[#d4af37]/50 shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                            {product.code}
                          </div>
                        </div>
                        
                        <div className="mt-4 flex-grow flex flex-col justify-between relative z-10">
                          <div>
                            <h4 className="font-playfair text-base font-bold text-[#FAF9F6] group-hover:text-[#FFA71A] transition-colors duration-300 line-clamp-1">
                              {product.name}
                            </h4>
                            <p className="text-xs text-[#FAF9F6]/60 mt-1.5 line-clamp-2 font-light font-inter leading-relaxed">
                              {product.description}
                            </p>
                          </div>
                          
                          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                            <span className="text-[9px] uppercase font-bold tracking-widest text-[#FAF9F6]/60 group-hover:text-[#FFA71A] transition-colors flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#FFA71A] shadow-[0_0_8px_#FFA71A]" />
                              View Details
                            </span>
                            <a
                              href={`https://wa.me/919381545585?text=${encodeURIComponent(product.whatsappMsg)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="p-2.5 rounded-full bg-[#1c1815] border border-[#FFA71A]/25 hover:bg-[#FFA71A] hover:text-[#1c1815] text-[#FFA71A] hover:border-[#FFA71A] transition-all hover:scale-110 shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
                              title="Quick WhatsApp Enquiry"
                            >
                              <MessageSquare className="w-3.5 h-3.5 fill-current" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </Tilt>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ProductLightbox 
        isOpen={lightboxState.isOpen}
        onClose={() => setLightboxState(prev => ({ ...prev, isOpen: false }))}
        product={currentLightboxProduct}
        onPrev={handlePrevProduct}
        onNext={handleNextProduct}
        hasPrev={lightboxState.productIndex > 0}
        hasNext={lightboxState.productIndex < lightboxState.productsList.length - 1}
      />
    </section>
  );
}