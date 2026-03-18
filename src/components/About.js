"use client";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-gray-100 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side - Image */}
        <div>
          <img
            src="/exterior1.jpeg"
            alt="Gulmohar Homestay"
            className="rounded-2xl shadow-xl w-full"
          />
        </div>

        {/* Right Side - Content */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 ">
            About Gulmohar Homestay
          </h2>

          <p className="text-gray-700 mb-4 leading-relaxed">
            Gulmohar Homestay is a peaceful family retreat located in
            the beautiful surroundings of Sangmeshwar, Ratnagiri.
            Surrounded by nature, it offers the perfect escape from
            busy city life.
          </p>

          <p className="text-gray-700 mb-4 leading-relaxed">
            Our villa features spacious air-conditioned bedrooms,
            clean washrooms, a fully equipped kitchen, and a large
            living hall designed for comfort and relaxation.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Whether you're planning a short weekend getaway or a
            relaxing family vacation, Gulmohar Homestay ensures a
            safe, cozy, and memorable stay experience.
          </p>
        </div>

      </div>
    </section>
  );
}