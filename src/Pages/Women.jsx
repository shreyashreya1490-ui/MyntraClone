
import { useEffect, useState } from "react";

import WomenOMGDeals from "../Components/WomenOMGDeals";
import WomenShopByCategory from "../Components/WomenShopByCategory";

import banner1 from "../assets/women-banner1.png";
import banner2 from "../assets/women-banner2.png";

function Women() {
  const banners = [banner1, banner2];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div className="w-full bg-white">

      {/* WOMEN BANNER SLIDER */}

      <section className="relative w-full overflow-hidden">

        <img
          src={banners[current]}
          alt="Women Fashion Banner"
          className="w-full h-auto block transition-all duration-700"
        />

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 rounded-full w-10 h-10 shadow text-xl"
        >
          ❮
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 rounded-full w-10 h-10 shadow text-xl"
        >
          ❯
        </button>

        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3">

          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full ${
                current === index
                  ? "bg-pink-600"
                  : "bg-white"
              }`}
            />
          ))}

        </div>

      </section>

      {/* WOMEN OMG DEALS */}

      <WomenOMGDeals />

      {/* WOMEN SHOP BY CATEGORY */}

      <WomenShopByCategory />

    </div>
  );
}

export default Women;
