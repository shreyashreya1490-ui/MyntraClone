
import React from "react";

const categories = [
  { name: "ANALOG WATCHES", price: "399", image: "analog-watches.jpg" },
  { name: "BAGGY JEANS", price: "799", image: "baggy-jeans.jpg" },
  { name: "BLOCK HEELS", price: "699", image: "block-heels.jpg" },
  { name: "CARGO PANTS", price: "799", image: "cargo-pants.jpg" },
  { name: "CROP SWEATSHIRTS", price: "799", image: "crop-sweatshirts.jpg" },
  { name: "CROP TOPS", price: "299", image: "crop-tops.jpg" },
  { name: "DENIM JACKETS", price: "999", image: "denim-jackets.jpg" },
  { name: "FLARED DRESSES", price: "599", image: "flared-dresses.jpg" },
  { name: "GOLD PLATED JEWELLERY", price: "299", image: "gold-plated-jewellery.jpg" },
  { name: "MINI SKIRTS", price: "599", image: "mini-skirts.jpg" },
  { name: "OVERSIZED TEES", price: "299", image: "oversized-tees.jpg" },
  { name: "RESORT SHIRTS", price: "599", image: "resort-shirts.jpg" },
  { name: "SHORT KURTIS", price: "599", image: "short-kurtis.jpg" },
  { name: "SLING BAGS", price: "299", image: "sling-bags.jpg" },
  { name: "WHITE SNEAKERS", price: "999", image: "white-sneakers.jpg" },
];

function DealCategories() {
  return (
    <section className="px-6 py-8">
      <h2 className="text-2xl font-bold tracking-widest mb-8">
        BIGGEST DEALS ON TOP DRIPS
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {categories.map((item, index) => (
          <div
            key={index}
            className="bg-indigo-600 p-2 text-white text-center"
          >
            <div className="relative overflow-hidden">
              <img
                src={`/assets/categories/${item.image}`}
                alt={item.name}
                className="w-full h-64 object-cover"
              />

              <h3 className="absolute bottom-0 left-0 w-full bg-black/60 py-2 text-sm font-bold">
                {item.name}
              </h3>
            </div>

            <p className="font-bold text-sm py-2">
              UNDER ₹{item.price}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default DealCategories;
