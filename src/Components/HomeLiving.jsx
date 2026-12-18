
import React from "react";

function Home() {
  const brands = [
    "SWAYAM",
    "H&M",
    "SPACES",
    "MARKS & SPENCER",
    "D'DECOR",
  ];

  const trends = [
    {
      title: "WEDDING CHECK-LIST",
      subtitle: "Make your big day more beautiful",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace",
    },
    {
      title: "COLOUR OF THE SEASON - WHITE",
      subtitle: "Clean. Calm. Classic.",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
    },
    {
      title: "HANDCRAFTED",
      subtitle: "Beautifully You. Home",
      image:
        "https://images.unsplash.com/photo-1603006905003-be475563bc59",
    },
  ];

  const categories = [
    {
      name: "Bed Linen",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace",
    },
    {
      name: "Furnishings",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
    },
    {
      name: "Art & Decor",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
    },
    {
      name: "Lamps & Lighting",
      image:
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
    },
  ];

  return (
    <div className="w-full bg-white text-gray-800">

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row mx-4 md:mx-12 mt-4 overflow-hidden">

        <div className="w-full md:w-3/4 relative group">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
            alt="Home Living"
            className="w-full h-[300px md:h-[450px object-cover"
          />

          <button
            aria-label="Previous banner"
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white rounded-full w-11 h-11 text-3xl shadow"
          >
            ‹
          </button>

          <button
            aria-label="Next banner"
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white rounded-full w-11 h-11 text-3xl shadow"
          >
            ›
          </button>
        </div>

        <div className="w-full md:w-1/4 flex flex-col justify-center p-8 md:p-10 bg-gray-50 shadow-lg">

          <p className="text-sm tracking-[4px] text-gray-500">
            HOME & LIVING
          </p>

          <h1 className="text-3xl md:text-4xl font-light leading-relaxed mt-4">
            YOUR HOME,
            <br />
            WITH LOVE
          </h1>

          <h3 className="font-bold mt-5 tracking-widest">
            FURNISH IN STYLE
          </h3>

          <button className="bg-black text-white px-7 py-3 mt-6 w-fit hover:bg-gray-700 transition">
            SHOP NOW →
          </button>

        </div>
      </section>

      {/* Offer Strip */}
      <div className="fixed right-0 top-1/3 bg-gray-700 text-white px-3 py-4 font-bold [writing-mode:vertical-rl] rotate-180 z-40 shadow-lg">
        UPTO ₹500 OFF
      </div>

      {/* Featured Brands */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 mt-12">

        <h2 className="text-xl md:text-2xl font-bold mb-6 tracking-widest">
          FEATURED BRANDS
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">

          {brands.map((brand, index) => (
            <div
              key={brand}
              className="h-24 border border-gray-200 flex items-center justify-center text-center px-2 font-bold text-base md:text-lg hover:shadow-lg hover:border-gray-400 transition cursor-pointer"
            >
              <span
                className={
                  index === 1
                    ? "text-red-600 text-4xl italic"
                    : ""
                }
              >
                {brand}
              </span>
            </div>
          ))}

        </div>
      </section>

      {/* Inspiration Section */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 mt-16 text-center">

        <h2 className="text-3xl md:text-4xl italic text-yellow-700 font-serif">
          Get Inspired...
        </h2>

        <p className="text-lg mt-2 mb-8 text-gray-600">
          Trends to Take Home
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {trends.map((item) => (
            <div
              key={item.title}
              className="text-center group cursor-pointer"
            >

              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 md:h-72 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <h3 className="font-bold mt-4 text-sm tracking-wider">
                {item.title}
              </h3>

              <p className="text-sm mt-2 text-gray-500">
                {item.subtitle}
              </p>

            </div>
          ))}

        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 mt-16">

        <h2 className="text-xl md:text-2xl font-bold tracking-widest mb-8 text-center">
          NICE TO SEE YOU, COME ON IN!
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          {categories.map((item) => (
            <div
              key={item.name}
              className="text-center group cursor-pointer"
            >

              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <h3 className="text-xl mt-4 font-medium tracking-wide">
                {item.name}
              </h3>

              <button className="mt-3 border border-black px-6 py-2 text-sm hover:bg-black hover:text-white transition">
                EXPLORE NOW
              </button>

            </div>
          ))}

        </div>
      </section>

      {/* Service Benefits */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 bg-gray-100 mt-16 py-10 px-6 text-center">

        <div>
          <div className="text-3xl mb-2">🚚</div>
          <b>Free Shipping</b>
          <p className="text-sm mt-1">Orders ₹999+</p>
        </div>

        <div>
          <div className="text-3xl mb-2">↻</div>
          <b>Easy Returns</b>
          <p className="text-sm mt-1">Hassle free returns</p>
        </div>

        <div>
          <div className="text-3xl mb-2">🔒</div>
          <b>Secure Payments</b>
          <p className="text-sm mt-1">100% secure checkout</p>
        </div>

        <div>
          <div className="text-3xl mb-2">♕</div>
          <b>Best Quality</b>
          <p className="text-sm mt-1">Premium products</p>
        </div>

        <div>
          <div className="text-3xl mb-2">☎</div>
          <b>24/7 Support</b>
          <p className="text-sm mt-1">We're here to help</p>
        </div>

      </section>

    </div>
  );
}

export default Home;
