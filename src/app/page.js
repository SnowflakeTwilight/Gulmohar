"use client";
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Gallery from "@/components/Gallery";
import Testimonals from "@/components/Testimonals";
// import Reservation from "@/components/Reservation";


export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (
    <div className="bg-black text-black min-h-screen">

      {/* Navbar */}
      <Navbar />
      <nav className="fixed top-0 left-0 right-0 w-full bg-black text-white z-50"></nav>

      {/* Hero Section */}
      <section id="home" className="relative w-full min-h-screen overflow-hidden scroll-mt-24">

        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover brightness-100 contrast-105"
        >
          <source src="/dronevideo.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Gulmohar Homestay 🌺
          </h1>

          <p className="text-2xl mb-4">
            Sangmeshwar, Ratnagiri
          </p>

          <p className="max-w-2xl text-lg md:text-xl">
            Escape the city chaos and wake up to peaceful mornings.
            A warm and welcoming homestay crafted for comfort,
            safety, and unforgettable family memories.
          </p>
        </div>

      </section>

      {/* Reservation */}
      {/* <section id="reservation" className="scroll-mt-24">
        <Reservation />
      </section> */}

      {/* About */}
      <section id="about" className="py-20 px-6 text-center bg-gray-100 scroll-mt-20">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-4xl font-bold">
            About Gulmohar Homestay
          </h2>

          <p className="text-gray-700">
            Gulmohar Homestay is a warm and welcoming space located in
            the peaceful surroundings of Sangmeshwar, Ratnagiri.
          </p>

          <p className="text-gray-700">
            The villa includes two spacious air-conditioned bedrooms,
            clean and well-maintained washrooms, and a modern kitchen.
          </p>

          <p className="text-gray-700">
            A large and comfortable hall creates the perfect space
            for family gatherings and relaxing evenings.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="scroll-mt-24">
        <Gallery />
      </section>

      {/* Reviews */}
      <section id="reviews" className="scroll-mt-24">
        <Testimonals />
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 scroll-mt-24 text-black bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center ">

          <div>
            <h2 className="text-4xl font-bold mb-8 ">
              Reach Us
            </h2>

            <p className="mb-4 text-lg ">
              <strong>Address:</strong><br />
              Gulmohar Homestay,<br />
              Sangmeshwar, Ratnagiri,<br />
              Maharashtra 415611
            </p>

            <p className="mb-4 text-lg ">
              <strong>Phone:</strong> +91 98765 43210
            </p>

            <p className="mb-6 text-lg">
              <strong>Email:</strong> gulmoharhomestay@gmail.com
            </p>

            <a
              href="https://maps.google.com/?q=Gulmohar+homestay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition duration-300"
            >
              Get Directions
            </a>
          </div>

          <div className="w-full aspect-square rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3811.901395459963!2d73.53064217098728!3d17.175007106449808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1fd0055698477%3A0x76edd6dc8b92401b!2sGulmohar%20homestay!5e0!3m2!1sen!2sin!4v1771681636337!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>
      </section>

    </div>
  );
}