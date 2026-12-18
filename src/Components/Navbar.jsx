
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {Search, User, Heart, ShoppingBag, Package, Gift, Headset, CreditCard,  ChevronRight, X, TrendingUp, Clock,} from "lucide-react";

import logo from "../assets/logo.png";

// ================= MENU DATA =================

const menuData = {
  MEN: [
    {
      title: "Topwear",
      items: [
        "T-Shirts",
        "Casual Shirts",
        "Formal Shirts",
        "Sweatshirts",
        "Sweaters",
        "Jackets",
        "Blazers",
      ],
    },
    {
      title: "Indian & Festive Wear",
      items: ["Kurtas", "Sherwanis", "Nehru Jackets", "Dhotis"],
    },
    {
      title: "Bottomwear",
      items: [
        "Jeans",
        "Casual Trousers",
        "Formal Trousers",
        "Shorts",
        "Track Pants",
      ],
    },
    {
      title: "Footwear",
      items: [
        "Casual Shoes",
        "Sports Shoes",
        "Formal Shoes",
        "Sneakers",
        "Sandals",
      ],
    },
  ],

  WOMEN: [
    {
      title: "Indian & Fusion Wear",
      items: [
        "Kurtas & Suits",
        "Sarees",
        "Ethnic Wear",
        "Lehenga",
        "Dupattas",
      ],
    },
    {
      title: "Western Wear",
      items: [
        "Dresses",
        "Tops",
        "T-Shirts",
        "Jeans",
        "Trousers",
        "Jumpsuits",
      ],
    },
    {
      title: "Footwear",
      items: ["Flats", "Heels", "Casual Shoes", "Boots", "Sports Shoes"],
    },
    {
      title: "Beauty & Personal Care",
      items: ["Makeup", "Skincare", "Lipstick", "Haircare", "Perfumes"],
    },
  ],

  KIDS: [
    {
      title: "Boys Clothing",
      items: ["T-Shirts", "Shirts", "Shorts", "Jeans", "Ethnic Wear"],
    },
    {
      title: "Girls Clothing",
      items: ["Dresses", "Tops", "T-Shirts", "Skirts", "Jeans"],
    },
    {
      title: "Footwear",
      items: ["Casual Shoes", "Sports Shoes", "Sandals", "Flip Flops"],
    },
  ],

  "HOME & LIVING": [
    {
      title: "Bed Linen",
      items: ["Bedsheets", "Bedding Sets", "Blankets", "Pillows"],
    },
    {
      title: "Home Decor",
      items: ["Plants", "Clocks", "Mirrors", "Wall Decor"],
    },
    {
      title: "Kitchen & Dining",
      items: ["Dinner Sets", "Cookware", "Mugs", "Storage"],
    },
  ],

  BEAUTY: [
    {
      title: "Makeup",
      items: ["Lipstick", "Foundation", "Mascara", "Nail Polish"],
    },
    {
      title: "Skincare",
      items: ["Face Wash", "Moisturizer", "Sunscreen", "Serum"],
    },
    {
      title: "Haircare",
      items: ["Shampoo", "Conditioner", "Hair Oil", "Hair Styling"],
    },
  ],
};

// ================= NAVBAR =================

function Navbar() {
  const navigate = useNavigate();

  const [activeMenu, setActiveMenu] = useState(null);
  const [activePopup, setActivePopup] = useState(null);

  const [searchText, setSearchText] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const menuItems = [
    "MEN",
    "WOMEN",
    "KIDS",
    "HOME & LIVING",
    "BEAUTY",
    "STUDIO",
  ];

  const trendingSearches = [
    "Kurtas",
    "T-Shirts",
    "Jeans",
    "Dresses",
    "Shoes",
    "Sarees",
    "Beauty Products",
    "Casual Shirts",
  ];

  // ================= CLOSE POPUPS =================

  const closeAll = () => {
    setActiveMenu(null);
    setActivePopup(null);
    setSearchOpen(false);
  };

  // ================= SEARCH FUNCTION =================

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchText.trim()) {
      navigate(
        `/products?search=${encodeURIComponent(searchText.trim())}`
      );

      setSearchText("");
      closeAll();
    }
  };

  const selectSearch = (item) => {
    navigate(`/products?search=${encodeURIComponent(item)}`);
    setSearchText("");
    closeAll();
  };

  // ================= POPUP TOGGLE =================

  const togglePopup = (name) => {
    setActivePopup((prev) => (prev === name ? null : name));
    setActiveMenu(null);
    setSearchOpen(false);
  };

  const filteredSearches = trendingSearches.filter((item) =>
    item.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <header
      className="w-full bg-white sticky top-0 z-50 shadow-sm"
      onMouseLeave={() => setActiveMenu(null)}
    >
      {/* ================= MAIN NAVBAR ================= */}

      <div className="h-20 px-5 lg:px-10 flex items-center justify-between gap-5">

        {/* LOGO */}

        <Link to="/" onClick={closeAll} className="shrink-0">
          <img
            src={logo}
            alt="Myntra"
            className="w-14 h-14 object-contain"
          />
        </Link>

        {/* NAVIGATION MENU */}

        <nav className="hidden lg:flex items-center h-full gap-5 xl:gap-7">

          {menuItems.map((item) => (
            <div
              key={item}
              onMouseEnter={() => {
                setActiveMenu(menuData[item] ? item : null);
                setActivePopup(null);
                setSearchOpen(false);
              }}
              className={`h-full flex items-center border-b-4 transition-colors ${
                activeMenu === item
                  ? "border-pink-500 text-pink-500"
                  : "border-transparent"
              }`}
            >
              <Link
                to={
                  item === "STUDIO"
                    ? "/studio"
                    : `/category/${item
                        .toLowerCase()
                        .replaceAll(" ", "-")}`
                }
                onClick={closeAll}
                className="text-xs font-extrabold text-gray-800 hover:text-pink-500 whitespace-nowrap"
              >
                {item}

                {item === "STUDIO" && (
                  <sup className="text-pink-500 ml-1 text-[9px]">
                    NEW
                  </sup>
                )}
              </Link>
            </div>
          ))}
        </nav>

        {/* ================= SEARCH BAR ================= */}

        <div className="relative flex-1 max-w-md hidden md:block">

          <form
            onSubmit={handleSearch}
            className={`flex items-center bg-gray-100 rounded-md px-4 py-3 gap-3 ${
              searchOpen ? "bg-white border border-gray-200" : ""
            }`}
          >
            <Search size={19} className="text-gray-500 shrink-0" />

            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onFocus={() => {
                setSearchOpen(true);
                setActivePopup(null);
                setActiveMenu(null);
              }}
              placeholder="Search for products, brands and more"
              className="w-full bg-transparent outline-none text-xs text-gray-700"
            />

            {searchText && (
              <button
                type="button"
                onClick={() => setSearchText("")}
              >
                <X size={17} className="text-gray-500" />
              </button>
            )}
          </form>

          {/* SEARCH DROPDOWN */}

          {searchOpen && (
            <div className="absolute top-full left-0 w-full bg-white shadow-xl border border-gray-100 z-[100 p-5">

              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-bold text-gray-500">
                  {searchText
                    ? "SEARCH SUGGESTIONS"
                    : "TRENDING SEARCHES"}
                </h3>

                <button onClick={() => setSearchOpen(false)}>
                  <X size={17} />
                </button>
              </div>

              <div className="space-y-4">

                {filteredSearches.map((item) => (
                  <button
                    key={item}
                    onClick={() => selectSearch(item)}
                    className="w-full flex items-center gap-3 text-sm text-gray-600 hover:text-pink-500 text-left"
                  >
                    {searchText ? (
                      <Search size={16} />
                    ) : (
                      <TrendingUp size={16} />
                    )}

                    {item}

                    <ChevronRight
                      size={15}
                      className="ml-auto"
                    />
                  </button>
                ))}

                {searchText && filteredSearches.length === 0 && (
                  <button
                    onClick={handleSearch}
                    className="text-sm text-pink-500 font-semibold"
                  >
                    Search for "{searchText}"
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ================= ACTION ICONS ================= */}

        <div className="flex items-center gap-4 lg:gap-6 shrink-0">

          {/* PROFILE */}

          <div
            className="relative"
            onMouseEnter={() => {
              setActivePopup("profile");
              setSearchOpen(false);
              setActiveMenu(null);
            }}
          >
            <button
              onClick={() => togglePopup("profile")}
              className={`flex flex-col items-center hover:text-pink-500 ${
                activePopup === "profile"
                  ? "text-pink-500"
                  : "text-gray-800"
              }`}
            >
              <User size={21} />
              <span className="text-[11px] font-bold">
                Profile
              </span>
            </button>

            {activePopup === "profile" && (
              <div className="absolute right-[-70px top-full pt-4 w-[290px z-[200">

                <div className="bg-white shadow-2xl border border-gray-100 p-5">

                  <h3 className="font-bold text-sm text-gray-800">
                    Welcome
                  </h3>

                  <p className="text-xs text-gray-500 mt-2 mb-4">
                    To access account and manage orders
                  </p>

                  <Link
                    to="/profile"
                    onClick={closeAll}
                    className="inline-block border border-pink-500 text-pink-500 px-4 py-2 text-xs font-bold hover:bg-pink-50"
                  >
                    LOGIN / SIGNUP
                  </Link>

                  <hr className="my-5 border-gray-200" />

                  <div className="space-y-4 text-sm text-gray-600">

                    <Link
                      to="/orders"
                      onClick={closeAll}
                      className="flex items-center gap-3 hover:text-pink-500"
                    >
                      <Package size={17} />
                      Orders
                    </Link>

                    <Link
                      to="/wishlist"
                      onClick={closeAll}
                      className="flex items-center gap-3 hover:text-pink-500"
                    >
                      <Heart size={17} />
                      Wishlist
                    </Link>

                    <Link
                      to="/profile"
                      onClick={closeAll}
                      className="flex items-center gap-3 hover:text-pink-500"
                    >
                      <Gift size={17} />
                      Gift Cards
                    </Link>

                    <Link
                      to="/profile"
                      onClick={closeAll}
                      className="flex items-center gap-3 hover:text-pink-500"
                    >
                      <CreditCard size={17} />
                      Saved Cards
                    </Link>

                    <Link
                      to="/profile"
                      onClick={closeAll}
                      className="flex items-center gap-3 hover:text-pink-500"
                    >
                      <User size={17} />
                      Edit Profile
                    </Link>

                    <Link
                      to="/profile"
                      onClick={closeAll}
                      className="flex items-center gap-3 hover:text-pink-500"
                    >
                      <Headset size={17} />
                      Contact Us
                    </Link>

                  </div>
                </div>
              </div>
            )}
          </div>

          {/* WISHLIST */}

          <div className="relative">

            <button
              onClick={() => togglePopup("wishlist")}
              className={`flex flex-col items-center hover:text-pink-500 ${
                activePopup === "wishlist"
                  ? "text-pink-500"
                  : "text-gray-800"
              }`}
            >
              <Heart size={21} />
              <span className="text-[11px] font-bold">
                Wishlist
              </span>
            </button>

            {activePopup === "wishlist" && (
              <div className="absolute right-[-65px top-full pt-4 w-[280px z-[200">

                <div className="bg-white shadow-2xl border border-gray-100 p-6 text-center">

                  <Heart
                    size={36}
                    className="mx-auto text-pink-500 mb-3"
                  />

                  <h3 className="font-bold text-sm text-gray-800">
                    Your Wishlist
                  </h3>

                  <p className="text-xs text-gray-500 mt-2 mb-5">
                    Save your favourite styles in one place.
                  </p>

                  <Link
                    to="/wishlist"
                    onClick={closeAll}
                    className="block border border-pink-500 text-pink-500 py-3 text-xs font-bold hover:bg-pink-50"
                  >
                    VIEW WISHLIST
                  </Link>

                  <button
                    onClick={() => {
                      navigate("/profile");
                      closeAll();
                    }}
                    className="text-xs text-gray-500 mt-4 hover:text-pink-500"
                  >
                    LOGIN TO VIEW SAVED ITEMS
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* BAG */}

          <div className="relative">

            <button
              onClick={() => togglePopup("bag")}
              className={`flex flex-col items-center hover:text-pink-500 ${
                activePopup === "bag"
                  ? "text-pink-500"
                  : "text-gray-800"
              }`}
            >
              <ShoppingBag size={21} />
              <span className="text-[11px] font-bold">
                Bag
              </span>
            </button>

            {activePopup === "bag" && (
              <div className="absolute right-0 top-full pt-4 w-[290px z-[200">

                <div className="bg-white shadow-2xl border border-gray-100 p-6 text-center">

                  <ShoppingBag
                    size={38}
                    className="mx-auto text-pink-500 mb-3"
                  />

                  <h3 className="font-bold text-sm text-gray-800">
                    Your Shopping Bag
                  </h3>

                  <p className="text-xs text-gray-500 mt-2 mb-5">
                    Hey, it feels so light! Your bag is empty.
                  </p>

                  <Link
                    to="/bag"
                    onClick={closeAll}
                    className="block border border-pink-500 text-pink-500 py-3 text-xs font-bold hover:bg-pink-50"
                  >
                    GO TO BAG
                  </Link>

                  <button
                    onClick={() => {
                      navigate("/wishlist");
                      closeAll();
                    }}
                    className="text-xs text-gray-500 mt-4 hover:text-pink-500"
                  >
                    ADD ITEMS FROM WISHLIST
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* ================= MOBILE SEARCH ================= */}

      <div className="px-4 pb-3 md:hidden relative">

        <form
          onSubmit={handleSearch}
          className="flex items-center gap-3 bg-gray-100 rounded-md px-4 py-3"
        >
          <Search size={18} />

          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onFocus={() => {
              setSearchOpen(true);
              setActivePopup(null);
            }}
            placeholder="Search products and brands"
            className="bg-transparent outline-none w-full text-xs"
          />
        </form>

        {searchOpen && (
          <div className="absolute left-4 right-4 top-full bg-white shadow-xl p-4 z-[200">

            <h3 className="text-xs font-bold text-gray-500 mb-3">
              TRENDING SEARCHES
            </h3>

            {filteredSearches.map((item) => (
              <button
                key={item}
                onClick={() => selectSearch(item)}
                className="block w-full text-left py-2 text-sm text-gray-600 hover:text-pink-500"
              >
                <Clock size={14} className="inline mr-2" />
                {item}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ================= MEGA MENU ================= */}

      {activeMenu && menuData[activeMenu] && (
        <div
          className="absolute top-full left-1/2 -translate-x-1/2 w-[94%] max-w-6xl bg-white shadow-xl border-t border-gray-100 z-[100"
          onMouseEnter={() => setActiveMenu(activeMenu)}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-8 py-7">

            {menuData[activeMenu].map((column, index) => (
              <div
                key={index}
                className={`flex flex-col gap-3 ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                } p-4`}
              >
                <h3 className="text-sm font-bold text-pink-600 border-b border-gray-200 pb-3">
                  {column.title}
                </h3>

                {column.items.map((product) => (
                  <Link
                    key={product}
                    to={`/products?category=${encodeURIComponent(product)}`}
                    onClick={closeAll}
                    className="text-[13px] text-gray-600 hover:text-black hover:font-bold transition-all"
                  >
                    {product}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= CLICK OUTSIDE ================= */}

      {(activePopup || searchOpen) && (
        <div
          className="fixed inset-0 z-[-1]"
          onClick={closeAll}
        />
      )}

    </header>
  );
}

export default Navbar;
