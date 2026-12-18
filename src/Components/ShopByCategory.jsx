
import React from "react";

import cat1 from "../assets/category-1.jpg";
import cat2 from "../assets/category-2.jpg";
import cat3 from "../assets/ethnic-wear.jpg";
import cat4 from "../assets/category-4.jpg";
import cat5 from "../assets/category-5.jpg";
import cat6 from "../assets/category-6.jpg";
import cat7 from "../assets/category-7.jpg";
import cat8 from "../assets/category-8.jpg";
import cat9 from "../assets/category-9.jpg";
import cat10 from "../assets/category-10.jpg";
import cat11 from "../assets/category-11.jpg";

const categories = [
  { image: cat1, name: "T-Shirts", offer: "40-80% OFF" },
  { image: cat2, name: "Sports Shoes", offer: "40-80% OFF" },
  { image: cat3, name: "Shirts", offer: "40-80% OFF" },
  { image: cat4, name: "Jeans", offer: "40-80% OFF" },
  { image: cat5, name: "Kurtas & Sets", offer: "50-80% OFF" },
  { image: cat6, name: "Trousers", offer: "40-80% OFF" },
  { image: cat7, name: "Track Pants", offer: "40-80% OFF" },
  { image: cat8, name: "Loungewear", offer: "40-80% OFF" },
  { image: cat9, name: "Innerwear", offer: "40-80% OFF" },
  { image: cat10, name: "Belts & Wallets", offer: "40-80% OFF" },
  { image: cat11, name: "Sunglasses & Frames", offer: "40-80% OFF" },
];

function ShopByCategory() {
  return (
    <section className="bg-white py-10 px-3 md:px-8">
      <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-10">
        <span className="bg-gradient-to from-purple-900 to-red-600 bg-clip-text text-transparent">
          SHOP BY CATEGORY
        </span>
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
        {categories.map((category, index) => (
          <div
            key={index}
            className="border-[5px] border-purple-400 bg-gradient-to from-purple-500 to-fuchsia-500 p-1 shadow-md hover:shadow-xl hover:scale-105 transition cursor-pointer"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-40 object-cover"
            />

            <div className="text-center text-black py-2">
              <h3 className="font-bold text-sm md:text-base">
                {category.name}
              </h3>

              <p className="font-extrabold text-lg mt-1">
                {category.offer}
              </p>

              <p className="text-sm font-semibold">Shop Now</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ShopByCategory;
