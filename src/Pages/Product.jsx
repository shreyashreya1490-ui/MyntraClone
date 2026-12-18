
import React from "react";
import { useSearchParams } from "react-router-dom";
import products from "../data/Product";

const Products = () => {
  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");
  const search = searchParams.get("search");

  const filteredProducts = products.filter((product) => {
    const matchesCategory = category
      ? product.category.toLowerCase() === category.toLowerCase()
      : true;

    const matchesSearch = search
      ? `${product.name} ${product.category} ${product.mainCategory}`
          .toLowerCase()
          .includes(search.toLowerCase())
      : true;

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="px-6 py-8">
      <h2 className="text-2xl font-bold mb-2">
        {category || search || "All Products"}
      </h2>

      <p className="text-sm text-gray-500 mb-6">
        {filteredProducts.length} Products Found
      </p>

      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500 py-16">
          No products found.
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-sm rounded-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-3">
                <h3 className="font-bold text-sm">
                  {product.brand}
                </h3>

                <p className="text-sm text-gray-600 mt-1">
                  {product.name}
                </p>

                <div className="flex gap-2 mt-2">
                  <span className="font-bold">
                    ₹{product.price}
                  </span>

                  <span className="line-through text-gray-400 text-sm">
                    ₹{product.oldPrice}
                  </span>
                </div>

                <p className="text-sm mt-2">
                  ⭐ {product.rating} ({product.reviews})
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
