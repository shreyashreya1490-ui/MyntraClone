
import React from "react";
import { useShop } from "../context/ShopContext";

const products = [
  { id: 1, brand: "TRESemme", name: "TRESemme Hydra Matrix Shampoo", price: 399, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500" },
  { id: 2, brand: "Dove", name: "Dove Peptide Bond Strength Shampoo", price: 349, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500" },
  { id: 3, brand: "Minimalist", name: "Minimalist SPF 50 Sunscreen", price: 499, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500" },
  { id: 4, brand: "GHAR SOAPS", name: "Set of 3 Magic Soap", price: 299, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=500" },
  { id: 5, brand: "Head & Shoulders", name: "Anti Dandruff Shampoo", price: 275, image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500" },
  { id: 6, brand: "SKIN1004", name: "Centella Ampoule", price: 699, image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=500" },
  { id: 7, brand: "Maybelline", name: "Fit Me Matte Compact Powder", price: 249, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500" },
  { id: 8, brand: "Pilgrim", name: "Rosemary Shampoo", price: 395, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500" },
  { id: 9, brand: "L'Oreal Paris", name: "Extraordinary Oil Shampoo", price: 450, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500" },
  { id: 10, brand: "Cetaphil", name: "Gentle Skin Cleanser", price: 399, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500" },
  { id: 11, brand: "Mamaearth", name: "Vitamin C Face Wash", price: 249, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500" },
  { id: 12, brand: "Neutrogena", name: "Hydro Boost Moisturizer", price: 599, image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=500" },
  { id: 13, brand: "Lakme", name: "Daily Wear Makeup", price: 499, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500" },
  { id: 14, brand: "The Ordinary", name: "Face Serum", price: 799, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500" },
  { id: 15, brand: "Nivea", name: "Body Lotion", price: 299, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=500" },
  { id: 16, brand: "Colorbar", name: "Beauty Makeup Essentials", price: 699, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500" },
];

const categories = [
  "Makeup",
  "Skincare",
  "Haircare",
  "Bath & Body",
  "Fragrances",
  "Beauty Accessories",
];

function Beauty() {
  const { addToBag, toggleWishlist, wishlist } = useShop();

  const isWishlisted = (id) =>
    wishlist.some((item) => item.id === id);

  return (
    <div className="min-h-screen bg-white">

      {/* Beauty Banner */}
      <div className="w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1600"
          alt="Beauty Collection"
          className="h-[220px w-full object-cover md:h-[350px"
        />
      </div>

      {/* Heading */}
      <div className="py-8 text-center">
        <h1 className="text-3xl font-bold tracking-wider text-pink-600 md:text-4xl">
          BEAUTY & PERSONAL CARE
        </h1>
        <p className="mt-2 text-gray-500">
          Discover your beauty favourites
        </p>
      </div>

      {/* Categories */}
      <div className="mb-10 flex flex-wrap justify-center gap-3 px-4">
        {categories.map((category) => (
          <button
            key={category}
            className="rounded-full border border-pink-300 px-5 py-2 text-gray-700 transition hover:bg-pink-500 hover:text-white"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products Heading */}
      <div className="mb-5 px-5 md:px-10">
        <h2 className="text-2xl font-bold text-gray-800">
          BEAUTY PRODUCTS
        </h2>
        <p className="mt-1 text-gray-500">
          Explore our latest beauty collection
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 gap-5 px-4 pb-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 md:px-10">

        {products.map((product) => (
          <div
            key={product.id}
            className="overflow-hidden rounded-lg bg-white shadow transition duration-300 hover:shadow-xl"
          >

            {/* Product Image */}
            <div className="relative h-[190px overflow-hidden bg-gray-100 md:h-[240px">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition duration-300 hover:scale-105"
              />

              {/* Wishlist */}
              <button
                onClick={() => toggleWishlist(product)}
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl shadow"
                aria-label="Add to wishlist"
              >
                {isWishlisted(product.id) ? "❤️" : "♡"}
              </button>
            </div>

            {/* Product Details */}
            <div className="p-3">
              <h3 className="text-sm font-semibold text-gray-900 md:text-base">
                {product.brand}
              </h3>

              <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                {product.name}
              </p>

              <p className="mt-2 font-bold text-gray-900">
                ₹{product.price}
              </p>

              {/* Add to Bag */}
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
    </div>
  );
}

export default Beauty;
