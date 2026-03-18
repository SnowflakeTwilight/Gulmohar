"use client";
import { useRef } from "react";

export default function Testimonals() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;

    const cardWidth = container.firstChild.offsetWidth + 24; // card width + gap

    const scrollAmount =
      window.innerWidth >= 1024
        ? cardWidth * 3 // desktop → 3 cards
        : window.innerWidth >= 768
        ? cardWidth * 2 // tablet → 2 cards
        : cardWidth;    // mobile → 1 card

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const reviews = [
    "/review1.png",
    "/review2.png",
    "/review3.png",
    "/review4.png",
    "/review5.png",
    "/review6.png",
    "/review7.png",
    "/review8.png",
    "/review9.png",
  ];

  return (
    <section id="reviews" className="py-20 bg-white relative">
      <h2 className="text-4xl font-bold text-center mb-12">
        Our Happy Customers
      </h2>

      {/* Arrows */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black text-white w-10 h-10 rounded-full shadow-lg z-10 hover:scale-110 transition"
      >
        ←
      </button>

      <button
        onClick={() => scroll("right")}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black text-white w-10 h-10 rounded-full shadow-lg z-10 hover:scale-110 transition"
      >
        →
      </button>

      {/* Scroll Container */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto no-scrollbar scroll-smooth px-6 gap-6"
      >
        {reviews.map((img, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3"
          >
            <img
              src={img}
              alt={`Review ${index + 1}`}
              className="w-full rounded-2xl shadow-xl"
            />
          </div>
        ))}
      </div>
    </section>
  );
}