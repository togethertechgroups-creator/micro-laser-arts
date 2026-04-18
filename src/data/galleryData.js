// Micro Laser Art - Category Gallery Data
// This file uses Vite's glob import to load all images from category folders.

const loadImages = (modules) => Object.values(modules);

export const galleryData = {
  "Acrylic Trophies": loadImages(import.meta.glob('../assets/acrylic/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })),
  "Brass Trophies": loadImages(import.meta.glob('../assets/brass trophy/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })),
  "Corporate Gifts": loadImages(import.meta.glob('../assets/corporategits/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })),
  "Medals": loadImages(import.meta.glob('../assets/medals/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })),
  "Metal Trophies": loadImages(import.meta.glob('../assets/metal trophy/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })),
  "Momentos": loadImages(import.meta.glob('../assets/momentos/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })),
  "Sports Trophies": loadImages(import.meta.glob('../assets/sports/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })),
  "Wooden Trophies": loadImages(import.meta.glob('../assets/wooden trophy/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })),
  "Gifts": loadImages(import.meta.glob('../assets/gifts/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })),
};

// Map old category keys to gallery keys if necessary
// Here they mostly match the names used in products.js

export const getCategoryThumbnail = (category) => {
  const images = galleryData[category];
  return images && images.length > 0 ? images[0] : null;
};
