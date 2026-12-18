
import { createContext, useContext, useEffect, useState } from "react";

const ShopContext = createContext();

export function ShopProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
  });

  const [bag, setBag] = useState(() => {
    return JSON.parse(localStorage.getItem("bag")) || [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("bag", JSON.stringify(bag));
  }, [bag]);

  const toggleWishlist = (product) => {
    setWishlist((old) =>
      old.some((item) => item.id === product.id)
        ? old.filter((item) => item.id !== product.id)
        : [...old, product]
    );
  };

  const addToBag = (product) => {
    setBag((old) =>
      old.some((item) => item.id === product.id)
        ? old
        : [...old, product]
    );
  };

  const removeFromBag = (id) => {
    setBag((old) => old.filter((item) => item.id !== id));
  };

  return (
    <ShopContext.Provider
      value={{
        wishlist,
        bag,
        toggleWishlist,
        addToBag,
        removeFromBag,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => useContext(ShopContext);
