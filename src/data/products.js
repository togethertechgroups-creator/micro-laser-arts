// Micro Laser Art - Product Catalog with Relevant Realistic Images

const productData = [
  { id: 3, category: "Wooden Trophies", name: "Premium Wooden Award", desc: "Expertly crafted wooden trophy with modern design." },
  { id: 5, category: "Brass Trophies", name: "Brass Heritage Trophy", desc: "Classic solid brass award for distinctive achievement." },
  { id: 7, category: "Metal Trophies", name: "Modern Metal Series", desc: "Sleek industrial metal trophy for corporate recognition." },
  { id: 9, category: "Acrylic Trophies", name: "Crystal-Clear Acrylic", desc: "High-grade polished acrylic with precision engraving." },
  { id: 11, category: "Sports Trophies", name: "Championship Sports Cup", desc: "Dynamic sports trophy celebrating athletic excellence." },
  { id: 13, category: "Medals", name: "Excellence Gold Medal", desc: "Premium struck medal with custom ribbon options." },
  { id: 15, category: "Momentos", name: "Bespoke Momento", desc: "Elegant commemorative piece for special occasions." },
  { id: 17, category: "Corporate Gifts", name: "Executive Gift Collection", desc: "Refined corporate gifts that represent your brand." },
  { id: 18, category: "Gifts", name: "Personalized Gifts", desc: "Unique and thoughtful gifts customized for your loved ones." }
];

import { galleryData, getCategoryThumbnail } from './galleryData';

// Only keep products that belong to categories we have folders for
export const products = productData
  .filter(product => galleryData[product.category] && galleryData[product.category].length > 0)
  .map(product => {
    const thumbnail = getCategoryThumbnail(product.category);
    const imageSource = thumbnail || "https://images.unsplash.com/photo-1605814389658-9a84497e6822?auto=format&fit=crop&q=80&w=800";

    return {
      ...product,
      description: product.desc,
      image: imageSource,
      gallery: galleryData[product.category] || [],
      whatsappMsg: `Hi Micro Laser Art, I am interested in the ${product.name} from your ${product.category} collection. Could you please share more details and pricing?`
    };
  });

const categoryCodeMap = {
  "Wooden Trophies": "WT",
  "Brass Trophies": "BT",
  "Metal Trophies": "MT",
  "Acrylic Trophies": "AT",
  "Sports Trophies": "ST",
  "Medals": "MD",
  "Momentos": "MM",
  "Corporate Gifts": "CG",
  "Gifts": "GF"
};

// Flatten galleryData into a list of individual products
export const allProductsList = Object.entries(galleryData).flatMap(([category, images]) => {
  const codePrefix = categoryCodeMap[category] || "LA";
  const catProductData = productData.find(p => p.category === category) || {};
  
  return images.map((image, index) => {
    const paddedIndex = String(index + 1).padStart(2, '0');
    const productCode = `${codePrefix}-${paddedIndex}`;
    
    // Convert plural category to singular for friendly titles
    let singularCategory = category;
    if (category.endsWith("ies")) {
      singularCategory = category.slice(0, -3) + "y";
    } else if (category.endsWith("s") && category !== "Gifts") {
      singularCategory = category.slice(0, -1);
    } else if (category === "Gifts") {
      singularCategory = "Gift";
    }

    return {
      id: `${category}-${index}`,
      code: productCode,
      category: category,
      name: `${singularCategory} ${productCode}`,
      image: image,
      description: catProductData.desc || `Exquisite custom designed ${singularCategory.toLowerCase()}.`,
      whatsappMsg: `Hi Micro Laser Art, I am interested in the ${singularCategory} with code ${productCode} from your ${category} collection. Could you please share more details and pricing?`
    };
  });
});