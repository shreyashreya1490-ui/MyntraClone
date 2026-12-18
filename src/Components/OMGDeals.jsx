
import React, { useEffect, useState } from "react";

import omg2 from "../assets/omg-2.jpg";
import omg3 from "../assets/omg-3.jpg";
import omg4 from "../assets/omg-4.jpg";
import omg5 from "../assets/omg-5.jpg";
import omg6 from "../assets/omg-6.jpg";

const deals = [
  {
    image: omg2,
    brand: "LOUIS PHILIPPE",
    offer: "MIN. 50% OFF",
    name: "Power Statements",
  },
  {
    image: omg3,
    brand: "ALLEN SOLLY",
    offer: "MIN. 50% OFF",
    name: "Cutesy Collection",
  },
  {
    image: omg4,
    brand: "PARK AVENUE",
    offer: "MIN. 55% OFF",
    name: "Stylish Selections",
  },
  {
    image: omg5,
    brand: "KISAH",
    offer: "MIN. 60% OFF",
    name: "Festive Collection",
  },
  {
    image: omg6,
    brand: "JACK & JONES",
    offer: "MIN. 50% OFF",
    name: "Most-Loved Styles",
  },
];

function OMGDeals() {
  const [current, setCurrent] = useState(0);

  // 3 slides
  const slides = [
    [deals[0], deals[1], deals[2], deals[3], deals[4]],
    [deals[1], deals[2], deals[3], deals[4], deals[0]],
    [deals[2], deals[3], deals[4], deals[0], deals[1]],
  ];

  // Automatic slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % 3);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + 3) % 3);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % 3);
  };

  return (
    <section className="w-full bg-white py-8 overflow-hidden">

      {/* Heading */}
      <div className="mx-4 md:mx-8 mb-6">
        <h2 className="text-4xl md:text-5xl font-black text-purple-700">
          OMG! DEALS
        </h2>
      </div>

      {/* Slider */}
      <div className="overflow-hidden px-3 md:px-5">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${current * 100}%)`,
          }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="min-w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
            >
              {slide.map((deal, i) => (
                <div
                  key={`${index}-${i}`}
                  className="overflow-hidden rounded-xl border-2 border-purple-500 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                  {/* Image */}
                  <div className="w-full overflow-hidden bg-gray-100">
                    <img
                      src={deal.image}
                      alt={deal.brand}
                      className="w-full h-[210px md:h-[280px object-cover"
                    />
                  </div>

                  {/* Brand */}
                  <div className="bg-white h-12 flex items-center justify-center px-2">
                    <p className="font-extrabold text-xs md:text-sm text-center text-gray-800">
                      {deal.brand}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Slider Controls */}
      <div className="flex justify-center items-center gap-4 mt-6">

        <button
          onClick={prevSlide}
          className="text-purple-700 text-xl font-bold"
        >
          ❮
        </button>

        {[0, 1, 2].map((dot) => (
          <button
            key={dot}
            onClick={() => setCurrent(dot)}
            className={`w-2.5 h-2.5 rounded-full transition ${
              current === dot ? "bg-purple-700" : "bg-gray-300"
            }`}
          />
        ))}

        <button
          onClick={nextSlide}
          className="text-purple-700 text-xl font-bold"
        >
          ❯
        </button>

      </div>
    </section>
  );
}

export default OMGDeals;
