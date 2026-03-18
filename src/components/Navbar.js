"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      const navbarHeight = 80; // height of navbar in px

      const sectionPosition =
        section.getBoundingClientRect().top + window.pageYOffset;

      window.scrollTo({
        top: sectionPosition - navbarHeight,
        behavior: "smooth",
      });

      setOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 w-full bg-black text-white z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <h1
          className="text-xl font-bold cursor-pointer"
          onClick={() => scrollToSection("home")}
        >
          Gulmohar Homestay
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          <button onClick={() => scrollToSection("home")} className="hover:text-gray-300">Home</button>
          <button onClick={() => scrollToSection("about")} className="hover:text-gray-300">About</button>
          <button onClick={() => scrollToSection("gallery")} className="hover:text-gray-300">Gallery</button>
          <button onClick={() => scrollToSection("reviews")} className="hover:text-gray-300">Reviews</button>
          <button onClick={() => scrollToSection("contact")} className="hover:text-gray-300">Contact</button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black flex flex-col items-center gap-6 py-6 border-t border-gray-700">
          <button onClick={() => scrollToSection("home")}>Home</button>
          <button onClick={() => scrollToSection("about")}>About</button>
          <button onClick={() => scrollToSection("gallery")}>Gallery</button>
          <button onClick={() => scrollToSection("reviews")}>Reviews</button>
          <button onClick={() => scrollToSection("contact")}>Contact</button>
        </div>
      )}
    </nav>
  );
}