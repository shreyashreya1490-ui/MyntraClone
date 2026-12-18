
import { useMemo, useState } from "react";
import products from "../data/Product";
import ProductCard from "./ProductCard";
import FilterSidebar from "./FilterSidebar";

function ProductListing({ category, heading }) {
  const [brand, setBrand] = useState([]);
  const [color, setColor] = useState([]);
  const [maxPrice, setMaxPrice] = useState(3000);
  const [sort, setSort] = useState("Recommended");
  const [bundle, setBundle] = useState("Bundles");
  const [country, setCountry] = useState("Country of Origin");
  const [size, setSize] = useState("Size");

  const filteredProducts = useMemo(() => {
    let result = products.filter(
      (product) =>
        product.category === category &&
        product.price <= maxPrice &&
        (brand.length === 0 || brand.includes(product.brand)) &&
        (color.length === 0 || color.includes(product.color))
    );

    if (sort === "Price Low to High") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "Price High to Low") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "Customer Rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [category, brand, color, maxPrice, sort]);

  return (
    <div className="min-h-screen bg-white text-[#282c3f]">

      {/* Breadcrumb */}
      <div className="px-6 pt-5">
        <p className="text-sm text-gray-500">
          Home / Clothing /{" "}
          <span className="font-semibold text-[#282c3f]">
            {heading}
          </span>
        </p>

        <h2 className="mt-3 text-lg font-bold">
          {heading}{" "}
          <span className="font-normal text-gray-400">
            - {filteredProducts.length} items
          </span>
        </h2>
      </div>

      {/* Filter Heading and Top Sorting */}
      <div className="mt-5 flex items-center border-b border-gray-200">

        <div className="w-[250px shrink-0 px-6 py-4">
          <h3 className="font-bold text-base">FILTERS</h3>
        </div>

        <div className="flex flex-1 items-center justify-between gap-4 px-6 py-3">

          <div className="flex items-center gap-7">

            <select
              value={bundle}
              onChange={(e) => setBundle(e.target.value)}
              className="cursor-pointer bg-white text-sm outline-none"
            >
              <option>Bundles</option>
              <option>Single</option>
              <option>Pack of 2</option>
              <option>Pack of 3</option>
            </select>

            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="cursor-pointer bg-white text-sm outline-none"
            >
              <option>Country of Origin</option>
              <option>India</option>
              <option>China</option>
            </select>

            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="cursor-pointer bg-white text-sm outline-none"
            >
              <option>Size</option>
              <option>S</option>
              <option>M</option>
              <option>L</option>
              <option>XL</option>
              <option>XXL</option>
            </select>

          </div>

          {/* Sort By */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-60 cursor-pointer border border-gray-300 bg-white px-4 py-3 text-sm outline-none"
          >
            <option value="Recommended">
              Sort by : Recommended
            </option>
            <option value="Price Low to High">
              Price Low to High
            </option>
            <option value="Price High to Low">
              Price High to Low
            </option>
            <option value="Customer Rating">
              Customer Rating
            </option>
          </select>

        </div>
      </div>

      {/* Main Content */}
      <div className="flex items-start">

        {/* Left Sidebar */}
        <aside className="w-[250px shrink-0 border-r border-gray-200">
          <FilterSidebar
            brand={brand}
            setBrand={setBrand}
            color={color}
            setColor={setColor}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
          />
        </aside>

        {/* Product Grid */}
        <main className="min-w-0 flex-1 px-5 py-6">

          {filteredProducts.length > 0 ? (

            <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 xl:grid-cols-4">

              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}

            </div>

          ) : (

            <div className="flex min-h-[400px flex-col items-center justify-center">
              <h2 className="text-xl font-bold">
                No Products Found
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Try changing your filters.
              </p>
            </div>

          )}

        </main>
      </div>

    </div>
  );
}

export default ProductListing;
