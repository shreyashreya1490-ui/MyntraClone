
import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

function CollectionPage({ data }) {
  // Safe data: products/categories missing hone par error nahi aayega
  const safeData = data || {};

  const products = Array.isArray(safeData.products)
    ? safeData.products
    : [];

  const categories = Array.isArray(safeData.categories)
    ? safeData.categories
    : [];

  const breadcrumb = safeData.breadcrumb || "Products";

  // Filter states
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [maxPrice, setMaxPrice] = useState(3000);
  const [sortBy, setSortBy] = useState("Recommended");
  const [brandSearch, setBrandSearch] = useState("");

  // Available brands
  const brands = [
    ...new Set(
      products
        .map((product) => product.brand)
        .filter(Boolean)
    ),
  ];

  // Checkbox select / unselect
  const toggleValue = (value, selected, setter) => {
    setter(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
    );
  };

  // Clear all filters
  const clearAll = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedSizes([]);
    setMaxPrice(3000);
    setSortBy("Recommended");
    setBrandSearch("");
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const productSizes = Array.isArray(product.sizes)
        ? product.sizes
        : [];

      return (
        (selectedCategories.length === 0 ||
          selectedCategories.includes(product.category)) &&
        (selectedBrands.length === 0 ||
          selectedBrands.includes(product.brand)) &&
        (selectedSizes.length === 0 ||
          selectedSizes.some((size) => productSizes.includes(size))) &&
        Number(product.price || 0) <= maxPrice
      );
    });

    if (sortBy === "Price: Low to High") {
      result.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    }

    if (sortBy === "Price: High to Low") {
      result.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    }

    if (sortBy === "Customer Rating") {
      result.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
    }

    return result;
  }, [
    products,
    selectedCategories,
    selectedBrands,
    selectedSizes,
    maxPrice,
    sortBy,
  ]);

  return (
    <div className="min-h-screen bg-white text-[#282c3f]">

      {/* Breadcrumb */}
      <div className="px-5 md:px-8 pt-5 text-xs text-gray-500">
        Home / Clothing /{" "}
        <b className="text-gray-800">{breadcrumb}</b>
      </div>

      {/* Heading */}
      <div className="px-5 md:px-8 py-5">
        <h1 className="text-xl font-bold">
          {breadcrumb}
          <span className="text-sm font-normal text-gray-400 ml-2">
            - {filteredProducts.length} items
          </span>
        </h1>
      </div>

      {/* Filter and Sort */}
      <div className="border-y border-gray-200 px-5 md:px-8 py-3 flex flex-wrap justify-between items-center gap-3">
        <div className="flex items-center gap-5">
          <b className="text-sm">FILTERS</b>

          <button
            onClick={clearAll}
            className="text-pink-500 text-xs font-bold"
          >
            CLEAR ALL
          </button>
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-300 p-2 text-sm outline-none rounded"
        >
          <option>Recommended</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Customer Rating</option>
        </select>
      </div>

      <div className="flex">

        {/* Sidebar */}
        <aside className="hidden md:block w-[250px shrink-0 border-r border-gray-200">

          {/* Categories */}
          <div className="p-5 border-b border-gray-200">
            <h3 className="font-bold text-sm mb-4">
              CATEGORIES
            </h3>

            {categories.map((category) => (
              <label
                key={category}
                className="flex items-center gap-3 mb-3 text-sm cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() =>
                    toggleValue(
                      category,
                      selectedCategories,
                      setSelectedCategories
                    )
                  }
                  className="accent-pink-500"
                />
                {category}
              </label>
            ))}
          </div>

          {/* Brand */}
          <div className="p-5 border-b border-gray-200">
            <h3 className="font-bold text-sm mb-4">
              BRAND
            </h3>

            <div className="flex items-center border border-gray-300 rounded px-2 mb-4">
              <Search size={16} className="text-gray-400" />

              <input
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                placeholder="Search brand"
                className="w-full p-2 text-xs outline-none"
              />
            </div>

            {brands
              .filter((brand) =>
                brand.toLowerCase().includes(brandSearch.toLowerCase())
              )
              .map((brand) => (
                <label
                  key={brand}
                  className="flex items-center gap-3 mb-3 text-sm cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() =>
                      toggleValue(
                        brand,
                        selectedBrands,
                        setSelectedBrands
                      )
                    }
                    className="accent-pink-500"
                  />
                  {brand}
                </label>
              ))}
          </div>

          {/* Price */}
          <div className="p-5 border-b border-gray-200">
            <h3 className="font-bold text-sm mb-4">
              PRICE
            </h3>

            <p className="text-sm mb-3">
              Up to ₹{maxPrice}
            </p>

            <input
              type="range"
              min="300"
              max="3000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-pink-500"
            />

            <div className="flex justify-between text-xs text-gray-400 mt-2">
              <span>₹300</span>
              <span>₹3000</span>
            </div>
          </div>

          {/* Size */}
          <div className="p-5 border-b border-gray-200">
            <h3 className="font-bold text-sm mb-4">
              SIZE
            </h3>

            <div className="flex flex-wrap gap-2">
              {["XS", "S", "M", "L", "XL", "XXL", "28", "30", "32", "34"].map(
                (size) => (
                  <button
                    key={size}
                    onClick={() =>
                      toggleValue(
                        size,
                        selectedSizes,
                        setSelectedSizes
                      )
                    }
                    className={`w-10 h-10 rounded-full border text-xs ${
                      selectedSizes.includes(size)
                        ? "border-pink-500 bg-pink-50 text-pink-600"
                        : "border-gray-300 hover:border-pink-500"
                    }`}
                  >
                    {size}
                  </button>
                )
              )}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1 min-w-0 p-3 md:p-5">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">

            {filteredProducts.map((product) => {
              const originalPrice = Number(
                product.originalPrice || product.price || 0
              );

              const price = Number(product.price || 0);

              const discount =
                originalPrice > price && originalPrice > 0
                  ? Math.round(
                      ((originalPrice - price) / originalPrice) * 100
                    )
                  : 0;

              const productSizes = Array.isArray(product.sizes)
                ? product.sizes
                : [];

              return (
                <div
                  key={product.id}
                  className="group cursor-pointer"
                >
                  {/* Product Image */}
                  <div className="relative w-full aspect-[3/4 overflow-hidden bg-gray-100">
                    <img
                      src={product.image}
                      alt={product.name || "Product"}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                    {product.rating && (
                      <span className="absolute bottom-3 left-2 bg-white px-2 py-1 rounded text-xs font-bold">
                        {product.rating} ★
                      </span>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="pt-3">
                    <h3 className="font-bold text-sm">
                      {product.name || product.brand || "Product"}
                    </h3>

                    <p className="text-gray-500 text-xs mt-1">
                      {product.description || product.category || ""}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <b className="text-sm">
                        Rs. {price}
                      </b>

                      {originalPrice > price && (
                        <>
                          <span className="text-xs text-gray-400 line-through">
                            Rs. {originalPrice}
                          </span>

                          <span className="text-xs text-orange-500">
                            ({discount}% OFF)
                          </span>
                        </>
                      )}
                    </div>

                    {productSizes.length > 0 && (
                      <p className="text-xs text-gray-400 mt-2">
                        Sizes: {productSizes.join(", ")}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}

          </div>

          {/* No Products */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <SlidersHorizontal
                size={35}
                className="mx-auto text-gray-400 mb-3"
              />

              <h2 className="font-bold">
                No products found
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Try changing your filters.
              </p>

              <button
                onClick={clearAll}
                className="mt-4 bg-pink-500 text-white px-5 py-2 rounded"
              >
                Clear Filters
              </button>
            </div>
          )}
        </main>

        {/* Offer Banner */}
        <div className="hidden xl:block w-12 shrink-0">
          <div className="fixed right-0 top-[30%] bg-[#535766] text-white h-[250px w-12 flex items-center justify-center">
            <span
              className="font-bold tracking-widest"
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}
            >
              UPTO ₹500 OFF
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CollectionPage;
