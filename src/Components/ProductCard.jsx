
import { Heart, ShoppingBag } from "lucide-react";
import { useShop } from "../context/ShopContext";

function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToBag } = useShop();

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  return (
    <div className="group min-w-0 bg-white">
      <div className="relative overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-[280px w-full object-cover transition duration-300 group-hover:scale-105"
        />

        <button
          onClick={() => toggleWishlist(product)}
          className="absolute right-3 top-3 rounded-full bg-white p-2 shadow"
        >
          <Heart
            size={20}
            fill={isWishlisted ? "#ff3f6c" : "none"}
            color={isWishlisted ? "#ff3f6c" : "#333"}
          />
        </button>

        <span className="absolute bottom-2 left-2 bg-white px-2 py-1 text-xs font-bold">
          {product.rating} ⭐ | {product.reviews}
        </span>
      </div>

      <div className="p-2">
        <h3 className="text-sm font-bold">{product.brand}</h3>

        <p className="mt-1 text-sm text-gray-500">
          {product.name}
        </p>

        <p className="mt-2 text-sm font-bold">
          Rs. {product.price}
          <span className="ml-2 text-xs font-normal text-gray-400 line-through">
            Rs. {product.oldPrice}
          </span>
          <span className="ml-1 text-xs text-orange-600">
            ({discount}% OFF)
          </span>
        </p>

        <button
          onClick={() => addToBag(product)}
          className="mt-3 flex w-full items-center justify-center gap-2 border border-pink-500 py-2 text-sm font-bold text-pink-500 hover:bg-pink-50"
        >
          <ShoppingBag size={16} />
          ADD TO BAG
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
