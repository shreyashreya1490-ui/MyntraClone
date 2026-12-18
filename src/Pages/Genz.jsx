
import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import BannerSlider from "../Components/BannerSlider";
import DealCategories from "../Components/DealCategories";
import { useShop } from "../Context/ShopContext";

const genZProducts = [
  {
    id: 101,
    brand: "Roadster",
    name: "Men Printed Oversized T-Shirt",
    price: 599,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
  },
  {
    id: 102,
    brand: "H&M",
    name: "Women Casual Crop Top",
    price: 499,
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500",
  },
  {
    id: 103,
    brand: "DressBerry",
    name: "Women Stylish Party Dress",
    price: 999,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500",
  },
  {
    id: 104,
    brand: "HRX",
    name: "Men Casual Sneakers",
    price: 1299,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  },
  {
    id: 105,
    brand: "Tokyo Talkies",
    name: "Women Denim Jeans",
    price: 799,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
  },
  {
    id: 106,
    brand: "Puma",
    name: "Unisex Sports Shoes",
    price: 1999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  },
  {
    id: 107,
    brand: "Anouk",
    name: "Women Printed Kurta",
    price: 699,
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e8?w=500",
  },
  {
    id: 108,
    brand: "Bewakoof",
    name: "Oversized Graphic T-Shirt",
    price: 449,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500",
  },
];

const trendingCategories = [
  "Oversized T-Shirts",
  "Streetwear",
  "Sneakers",
  "Crop Tops",
  "Denim",
  "Party Wear",
];

function GenZ() {
  const { addToBag, toggleWishlist, isWishlisted } = useShop();

  return (
    <>
      <Navbar />

      <main className="w-full bg-white">

        {/* Banner Slider */}
        <BannerSlider />

        {/* GenZ Heading */}
        <section className="px-4 py-10 text-center md:px-10">
          <h1 className="text-3xl font-extrabold tracking-wider text-pink-600 md:text-5xl">
            GEN Z FASHION
          </h1>

          <p className="mt-3 text-gray-500">
            Your style. Your vibe. Your rules.
          </p>
        </section>

        {/* Deal Categories */}
        <DealCategories />

        {/* Trending Categories */}
        <section className="px-4 py-10 md:px-10">
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">
            TRENDING CATEGORIES
          </h2>

          <div className="flex flex-wrap justify-center gap-3">
            {trendingCategories.map((category) => (
              <button
                key={category}
                className="rounded-full border border-pink-400 px-5 py-3 text-sm font-semibold transition hover:bg-pink-500 hover:text-white"
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Trending Products */}
        <section className="px-4 pb-12 md:px-10">

          <div className="mb-7">
            <h2 className="text-2xl font-bold text-gray-800 md:text-3xl">
              GEN Z TRENDING NOW
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Explore the latest styles and collections.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">

            {genZProducts.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-lg bg-white shadow transition hover:shadow-xl"
              >

                {/* Product Image */}
                <div className="relative h-[190px overflow-hidden bg-gray-100 md:h-[260px">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />

                  {/* Wishlist */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl shadow"
                  >
                    {isWishlisted(product.id) ? "❤️" : "♡"}
                  </button>

                </div>

                {/* Product Details */}
                <div className="p-3">

                  <h3 className="font-bold text-gray-900">
                    {product.brand}
                  </h3>

                  <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                    {product.name}
                  </p>

                  <p className="mt-2 font-bold text-gray-900">
                    ₹{product.price}
                  </p>

                  <button
                    onClick={() => addToBag(product)}
                    className="mt-3 w-full rounded bg-pink-500 py-2 text-sm font-bold text-white transition hover:bg-pink-600"
                  >
                    ADD TO BAG
                  </button>

                </div>
              </div>
            ))}

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default GenZ;
