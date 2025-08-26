import { useState } from "react";

export default function Sidebar({ categories, onFilterChange }) {
  const [selectedCat, setSelectedCat] = useState("");
  const [price, setPrice] = useState(200);

  function handleCategoryChange(cat) {
    setSelectedCat(cat);
    onFilterChange({ category: cat, maxPrice: price });
  }

  function handlePriceChange(e) {
    const val = Number(e.target.value);
    setPrice(val);
    onFilterChange({ category: selectedCat, maxPrice: val });
  }

  function clearFilters() {
    setSelectedCat("");
    setPrice(200);
    onFilterChange({ category: "", maxPrice: 200 });
  }

  return (
    <aside className="space-y-6">
      <div className="bg-blue-600 text-white p-5 rounded-xl shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Categories</h2>
          <button
            onClick={clearFilters}
            className="text-sm underline hover:text-gray-200"
          >
            Clear
          </button>
        </div>

        <div className="flex flex-col space-y-2">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name="category"
              value=""
              checked={selectedCat === ""}
              onChange={() => handleCategoryChange("")}
            />
            <span>All</span>
          </label>
          {categories.map((cat) => (
            <label
              key={cat}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <input
                type="radio"
                name="category"
                value={cat}
                checked={selectedCat === cat}
                onChange={() => handleCategoryChange(cat)}
              />
              <span className="capitalize">{cat}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="bg-white p-5 rounded-xl shadow border">
        <h3 className="text-sm font-semibold mb-2">Price (max)</h3>
        <input
          type="range"
          min="0"
          max="1000"
          value={price}
          onChange={handlePriceChange}
          className="w-full"
        />
        <div className="flex justify-between text-sm mt-1">
          <span>0</span>
          <span>{price}</span>
          <span>1000</span>
        </div>
      </div>
    </aside>
  );
}

