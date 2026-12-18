
function FilterSidebar({ brand, setBrand, color, setColor, maxPrice, setMaxPrice }) {
  const brands = [
    "Arrow",
    "Van Heusen",
    "Louis Philippe",
    "Peter England",
    "HIGHLANDER",
    "Libas",
    "DressBerry",
    "Anouk"
  ];

  const colors = ["Blue", "Black", "White", "Pink", "Maroon"];

  return (
    <aside className="hidden w-[240px shrink-0 border-r md:block">

      <div className="border-b p-5">
        <h3 className="mb-5 font-bold">BRAND</h3>

        {brands.map((item) => (
          <label key={item} className="mb-3 flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={brand.includes(item)}
              onChange={() =>
                setBrand((old) =>
                  old.includes(item)
                    ? old.filter((b) => b !== item)
                    : [...old, item]
                )
              }
            />
            {item}
          </label>
        ))}
      </div>

      <div className="border-b p-5">
        <h3 className="mb-5 font-bold">PRICE</h3>

        <input
          type="range"
          min="300"
          max="3000"
          step="100"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-pink-500"
        />

        <p className="mt-3 text-sm">
          Rs. 300 - Rs. {maxPrice}
        </p>
      </div>

      <div className="p-5">
        <h3 className="mb-5 font-bold">COLOR</h3>

        {colors.map((item) => (
          <label key={item} className="mb-3 flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={color.includes(item)}
              onChange={() =>
                setColor((old) =>
                  old.includes(item)
                    ? old.filter((c) => c !== item)
                    : [...old, item]
                )
              }
            />
            {item}
          </label>
        ))}
      </div>
    </aside>
  );
}

export default FilterSidebar;
