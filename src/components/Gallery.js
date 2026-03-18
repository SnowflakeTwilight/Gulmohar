"use client";
import { useState } from "react";
import Image from "next/image";

const galleryData = [
  // Exterior
  { src: "/exterior1.jpeg", category: "exterior", featured: true },
  { src: "/exterior2.jpeg", category: "exterior", featured: false },
  { src: "/exterior3.jpeg", category: "exterior", featured: false },
  { src: "/exterior4.jpeg", category: "exterior", featured: false },
  { src: "/exterior5.jpeg", category: "exterior", featured: true },
  { src: "/exterior6.jpeg", category: "exterior", featured: false },
  { src: "/exterior7.jpeg", category: "exterior", featured: true },

  // Bedrooms
  { src: "/bedroom1.jpeg", category: "bedroom", featured: false },
  { src: "/bedroom2.jpeg", category: "bedroom", featured: false },
  { src: "/bedroom3.jpeg", category: "bedroom", featured: true },
  { src: "/bedroom4.jpeg", category: "bedroom", featured: true },

  // Kitchen
  { src: "/kitchen1.jpeg", category: "kitchen", featured: true },

  // Hall
  { src: "/hall1.jpeg", category: "hall", featured: true },
  { src: "/hall2.jpeg", category: "hall", featured: false },

  // Terrace (fixed spelling)
  { src: "/terrece1.jpeg", category: "terrece", featured: false },
  { src: "/terrece2.jpeg", category: "terrece", featured: true },

];

const categories = [
  { key: "all", label: "All" },
  { key: "bedroom", label: "Bedrooms" },
  { key: "kitchen", label: "Kitchen" },
  { key: "hall", label: "Hall" },
  { key: "terrece", label: "Terrece" },
  { key: "exterior", label: "Exterior" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredImages = galleryData.filter((img) => {
    if (activeCategory === "all") return img.featured === true;
    return img.category === activeCategory;
  });

  return (
    <section className="px-6 py-16 bg-white">
      <h2 className="text-3xl font-bold text-center mb-8">Gallery</h2>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`px-6 py-2 rounded-full capitalize transition ${
              activeCategory === cat.key
                ? "bg-black text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
        {filteredImages.map((image, index) => (
          <div
            key={index}
            className={`relative overflow-hidden rounded-2xl shadow-lg ${
              index % 4 === 0 ? "sm:row-span-2" : ""
            }`}
          >
            <Image
              src={image.src}
              alt={image.category}
              fill
              className="object-cover hover:scale-110 transition duration-500"
            />
          </div>
        ))}
      </div>
    </section>
  );
}