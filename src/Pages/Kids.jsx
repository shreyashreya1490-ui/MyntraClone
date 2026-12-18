
import React, { useState, useEffect } from "react";

// ================= SLIDE IMAGES =================
import slide1 from "../assets/slide1.jpg";
import slide2 from "../assets/slide2.jpg";
import slide3 from "../assets/slide3.jpg";
import slide4 from "../assets/slide4.jpg";

// ================= FAVOURITE BRANDS =================
import brand1 from "../assets/brand1.png";
import brand2 from "../assets/brand2.png";
import brand3 from "../assets/brand3.png";
import brand4 from "../assets/brand4.png";
import brand5 from "../assets/brand5.png";
import brand6 from "../assets/brand6.png";
import brand7 from "../assets/brand7.png";
import brand8 from "../assets/brand8.png";
import brand9 from "../assets/brand9.png";

// ================= TOP PICKS =================
import pick1 from "../assets/pick1.jpg";
import pick2 from "../assets/pick2.jpg";
import pick3 from "../assets/pick3.jpg";
import pick4 from "../assets/pick4.jpg";
import pick5 from "../assets/pick5.jpg";

// ================= FASHION & ESSENTIALS =================
import masks from "../assets/masks.jpg";
import babycare from "../assets/babycare.jpg";
import shorts from "../assets/shorts.jpg";
import valuePacks from "../assets/value-packs.jpg";
import sleepwear from "../assets/sleepwear.jpg";
import tshirts from "../assets/tshirts.jpg";
import dresses from "../assets/dresses.jpg";
import footwear from "../assets/footwear.jpg";
import ethnic from "../assets/ethnic-wear.jpg";
import accessories from "../assets/accessories.jpg";


function Kids() {

  // ================= SLIDER =================

  const slides = [
    slide1,
    slide2,
    slide3,
    slide4,
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      (prev - 1 + slides.length) % slides.length
    );
  };


  // ================= FAVOURITE BRANDS =================

  const favouriteBrands = [
    brand1,
    brand2,
    brand3,
    brand4,
    brand5,
    brand6,
    brand7,
    brand8,
    brand9,
  ];


  // ================= TOP PICKS =================

  const topPicks = [
    { name: "Kids Fashion", image: pick1 },
    { name: "Trendy Outfits", image: pick2 },
    { name: "Summer Collection", image: pick3 },
    { name: "Sports Wear", image: pick4 },
    { name: "Casual Wear", image: pick5 },
  ];


  // ================= ICONIC BRANDS =================

  const iconicBrands = [
    { name: "H&M", image: brand1 },
    { name: "MANGO KIDS", image: brand2 },
    { name: "CHICCO", image: brand3 },
    { name: "MARKS & SPENCER", image: brand4 },
    { name: "TOMMY HILFIGER", image: brand5 },
  ];


  // ================= FASHION & ESSENTIALS =================

  const essentials = [
    { name: "PROTECTIVE MASKS", image: masks },
    { name: "BABY CARE", image: babycare },
    { name: "SHORTS", image: shorts },
    { name: "VALUE PACKS & SETS", image: valuePacks },
    { name: "SLEEPWEAR & INNERWEAR", image: sleepwear },
    { name: "T-SHIRTS", image: tshirts },
    { name: "DRESSES", image: dresses },
    { name: "FOOTWEAR", image: footwear },
    { name: "ETHNIC WEAR", image: ethnic },
    { name: "ACCESSORIES", image: accessories },
  ];


  // ================= BUDGET BUY =================

  const budgetItems = [
    { name: "T-SHIRTS", price: "499" },
    { name: "DRESSES", price: "799" },
    { name: "ETHNIC WEAR", price: "999" },
    { name: "SHORTS", price: "599" },
    { name: "VALUE PACKS", price: "799" },
    { name: "FOOTWEAR", price: "699" },
  ];


  // ================= MORE BRANDS =================

  const moreBrands = [
    "Lifestyle",
    "Pepe Jeans",
    "HRX",
    "Sangria",
    "Cherokee",
  ];


  // ================= MAIN RETURN =================

  return (

    <main className="w-full bg-white text-[#282c3f] overflow-hidden">

      {/* ================= KIDS BANNER SLIDER ================= */}

      <section className="w-full relative mt-2 overflow-hidden">

        <img
          src={slides[current]}
          alt="Kids Fashion Banner"
          className="w-full h-[220px sm:h-[300px md:h-[420px object-cover"
        />

        {/* Previous Button */}

        <button
          onClick={prevSlide}
          aria-label="Previous banner"
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white text-black w-10 h-10 rounded-full text-3xl shadow-lg hover:bg-pink-100"
        >
          ‹
        </button>

        {/* Next Button */}

        <button
          onClick={nextSlide}
          aria-label="Next banner"
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white text-black w-10 h-10 rounded-full text-3xl shadow-lg hover:bg-pink-100"
        >
          ›
        </button>

        {/* Slider Dots */}

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">

          {slides.map((_, index) => (

            <button
              key={index}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`w-3 h-3 rounded-full transition ${
                current === index
                  ? "bg-pink-600 scale-125"
                  : "bg-white"
              }`}
            />

          ))}

        </div>

      </section>


      {/* ================= FAVOURITE BRANDS ================= */}

      <section className="px-6 md:px-10 pt-10 pb-6">

        <h2 className="text-xl md:text-2xl font-bold tracking-[2px] mb-7">
          FAVOURITE BRANDS
        </h2>

        <div className="flex gap-5 overflow-x-auto pb-3 scrollbar-width:none [&::-webkit-scrollbar]:hidden">

          {favouriteBrands.map((brand, i) => (

            <img
              key={i}
              src={brand}
              alt={`Favourite brand ${i + 1}`}
              className="w-24 h-24 md:w-28 md:h-28 rounded-full border border-gray-200 object-cover shrink-0 hover:scale-105 transition cursor-pointer"
            />

          ))}

        </div>

      </section>


      {/* ================= TOP PICKS ================= */}

      <section className="px-6 md:px-10 py-7">

        <h2 className="text-xl md:text-2xl font-bold tracking-[2px] mb-6">
          TOP PICKS
        </h2>

        <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-width:none [&::-webkit-scrollbar]:hidden">

          {topPicks.map((item, i) => (

            <div
              key={i}
              className="min-w-[240px md:min-w-[290px h-32 md:h-40 relative rounded overflow-hidden group cursor-pointer shrink-0"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to from-black/70 to-transparent flex items-end p-3">

                <h3 className="text-white font-bold">
                  {item.name}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ================= ICONIC BRANDS ================= */}

      <section className="px-6 md:px-10 py-7">

        <h2 className="text-xl md:text-2xl font-bold tracking-[2px] mb-6">
          ICONIC BRANDS
        </h2>

        <div className="bg-gradient-to from-red-600 to-red-500 p-3 md:p-4 flex gap-4 overflow-x-auto scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

          {iconicBrands.map((brand, i) => (

            <div
              key={i}
              className="min-w-[210px md:min-w-[270px bg-white rounded-xl overflow-hidden border-2 border-white shrink-0"
            >

              <img
                src={brand.image}
                alt={brand.name}
                className="w-full h-28 md:h-36 object-cover"
              />

              <h3 className="h-10 flex items-center justify-center font-bold text-sm">
                {brand.name}
              </h3>

            </div>

          ))}

        </div>

      </section>


      {/* ================= FASHION & ESSENTIALS ================= */}

      <section className="px-6 md:px-10 py-7">

        <h2 className="text-xl md:text-2xl font-bold tracking-[2px] mb-6">
          FASHION & ESSENTIALS
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">

          {essentials.map((item, i) => (

            <div
              key={i}
              className="text-center cursor-pointer group"
            >

              <div className="overflow-hidden rounded">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-44 md:h-60 object-cover group-hover:scale-105 transition duration-300"
                />

              </div>

              <h3 className="text-xs md:text-sm font-bold mt-2">
                {item.name}
              </h3>

            </div>

          ))}

        </div>

      </section>


      {/* ================= BUDGET BUY ================= */}

      <section className="px-6 md:px-10 py-7">

        <h2 className="text-xl md:text-2xl font-bold tracking-[2px] mb-6">
          BUDGET BUY
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">

          {budgetItems.map((item, i) => (

            <div
              key={i}
              className="min-h-40 md:min-h-48 bg-gradient-to from-[#e7a007] to-[#ed8c0c] text-black flex flex-col justify-center items-center text-center p-3 hover:scale-105 transition cursor-pointer"
            >

              <h3 className="font-bold text-sm md:text-base">
                {item.name}
              </h3>

              <p className="mt-3 text-lg">
                UNDER
              </p>

              <h2 className="text-3xl font-bold">
                ₹{item.price}
              </h2>

            </div>

          ))}

        </div>

      </section>


      {/* ================= SHOP MORE BRANDS ================= */}

      <section className="px-6 md:px-10 py-7">

        <h2 className="text-xl md:text-2xl font-bold tracking-[2px] mb-6">
          SHOP MORE BRANDS
        </h2>

        <div className="flex justify-between gap-6 overflow-x-auto pb-5 [scrollbar-width:none [&::-webkit-scrollbar]:hidden">

          {moreBrands.map((brand, i) => (

            <div
              key={i}
              className="min-w-32 h-32 md:min-w-44 md:h-44 rounded-full border border-gray-200 shadow-sm flex items-center justify-center text-center font-bold text-lg md:text-xl hover:scale-105 transition cursor-pointer shrink-0"
            >

              {brand}

            </div>

          ))}

        </div>

      </section>

    </main>

  );
}

export default Kids;
