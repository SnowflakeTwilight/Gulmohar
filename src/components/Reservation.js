"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import "react-datepicker/dist/react-datepicker.css";

const DatePicker = dynamic(() => import("react-datepicker"), {
  ssr: false,
});

export default function Reservation() {
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);

  return (
    <section className="py-20 px-6 bg-gray-100">
      <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-lg">

        <h2 className="text-4xl font-bold text-center mb-10">
          Reserve Your Stay
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="block mb-2 font-semibold">Check-In</label>
            <DatePicker
              selected={checkIn}
              onChange={(date) => setCheckIn(date)}
              className="w-full border p-3 rounded-lg"
              placeholderText="Select check-in date"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Check-Out</label>
            <DatePicker
              selected={checkOut}
              onChange={(date) => setCheckOut(date)}
              className="w-full border p-3 rounded-lg"
              placeholderText="Select check-out date"
            />
          </div>

        </div>

        <div className="text-center mt-8">
          <button className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition">
            Check Availability
          </button>
        </div>

      </div>
    </section>
  );
}