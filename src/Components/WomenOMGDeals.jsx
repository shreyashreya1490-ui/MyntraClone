
import { useEffect, useState } from "react";

import omg1 from "../assets/women-Footwear.jpg";
import omg2 from "../assets/women.png";
import omg3 from "../assets/women-tops.jpg";
import omg4 from "../assets/women-sarees.jpg";
import omg5 from "../assets/women-kurtas.jpg";
import omg6 from "../assets/women-jeans.jpg";

// Images slides
const slides = [
  [omg1, omg2, omg3],
  [omg4, omg5, omg6],
];

function WomenOMGDeals() {
  const [current, setCurrent] = useState(0);

  // Auto Slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // Previous Slide
  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Next Slide
  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="w-full py-10 px-5 md:px-12 overflow-hidden">

      <h2 className="text-3xl md:text-4xl font-extrabold text-purple-700 mb-8">
        OMG! DEALS
      </h2>

      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${current * 100}%)`,
          }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="min-w-full grid grid-cols-3 gap-3"
            >
              {slide.map((image, i) => (
                <img
                  key={i}
                  src={image}
                  alt="Women OMG Deals"
                  className="w-full h-auto object-cover rounded-lg"
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* SLIDER BUTTONS */}
      <div className="flex justify-center gap-4 mt-6">

        <button
          onClick={prevSlide}
          className="bg-purple-700 text-white px-4 py-2 rounded-full hover:bg-purple-800"
        >
          ❮
        </button>

        <button
          onClick={nextSlide}
          className="bg-purple-700 text-white px-4 py-2 rounded-full hover:bg-purple-800"
        >
          ❯
        </button>

      </div>
    </section>
  );
}

export default WomenOMGDeals;
