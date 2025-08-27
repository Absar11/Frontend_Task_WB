import { useState } from "react";

export default function Sidebar({ categories = [], onFilterChange }) {
  const [selectedCatBlue, setSelectedCatBlue] = useState("");
  const [priceBlue, setPriceBlue] = useState(200);

  const [selectedCatWhite, setSelectedCatWhite] = useState("");
  const [priceWhite, setPriceWhite] = useState(5000);

  function handleCategoryChangeBlue(cat) {
    setSelectedCatBlue(cat);
    onFilterChange &&
      onFilterChange({ section: "filters", category: cat, maxPrice: priceBlue });
  }

  function handlePriceChangeBlue(e) {
    const val = Number(e.target.value);
    setPriceBlue(val);
    onFilterChange &&
      onFilterChange({ section: "filters", category: selectedCatBlue, maxPrice: val });
  }

  function clearFiltersBlue() {
    setSelectedCatBlue("");
    setPriceBlue(200);
    onFilterChange &&
      onFilterChange({ section: "filters", category: "", maxPrice: 200 });
  }

  function handleCategoryChangeWhite(cat) {
    setSelectedCatWhite(cat);
    onFilterChange &&
      onFilterChange({ section: "category", category: cat, maxPrice: priceWhite });
  }

  function handlePriceChangeWhite(e) {
    const val = Number(e.target.value);
    setPriceWhite(val);
    onFilterChange &&
      onFilterChange({ section: "category", category: selectedCatWhite, maxPrice: val });
  }

  function clearFiltersWhite() {
    setSelectedCatWhite("");
    setPriceWhite(5000);
    onFilterChange &&
      onFilterChange({ section: "category", category: "", maxPrice: 5000 });
  }

  function CategoryRadios({ selectedCat, onChange, accentClass, name }) {
    return (
      <div className="flex flex-col space-y-2 mt-2">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name={name}
            value=""
            checked={selectedCat === ""}
            onChange={() => onChange("")}
            className={accentClass}
          />
          <span>All</span>
        </label>
        {categories.map((cat) => (
          <label key={cat} className="flex items-center space-x-2 cursor-pointer">
            <input
              type="radio"
              name={name}
              value={cat}
              checked={selectedCat === cat}
              onChange={() => onChange(cat)}
              className={accentClass}
            />
            <span className="capitalize">{cat}</span>
          </label>
        ))}
      </div>
    );
  }

  return (
    <aside className="flex flex-col md:w-72 w-full space-y-6">
      {/* Blue Filters Panel */}
      <div className="bg-blue-600 text-white p-5 rounded-xl shadow-lg w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Filters</h2>
          <button
            onClick={clearFiltersBlue}
            className="text-sm underline hover:text-gray-200"
          >
            Clear
          </button>
        </div>
        <span className="block font-bold mb-1">Category</span>
        <CategoryRadios
          selectedCat={selectedCatBlue}
          onChange={handleCategoryChangeBlue}
          accentClass="accent-white"
          name="blue-category"
        />
        <div className="mt-6">
          <span className="block font-bold mb-1">Price</span>
          <input
            type="range"
            min="0"
            max="1000"
            value={priceBlue}
            onChange={handlePriceChangeBlue}
            className="w-full mt-2 accent-white"
          />
          <div className="flex justify-between text-sm mt-1">
            <span>0</span>
            <span>{priceBlue}</span>
            <span>1000</span>
          </div>
        </div>
      </div>

      {/* White Category Panel */}
      <div className="bg-white p-5 rounded-xl shadow border w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-800">Category</h2>
          <button
            onClick={clearFiltersWhite}
            className="text-sm underline text-blue-600 hover:text-blue-800"
          >
            Clear
          </button>
        </div>
        <span className="block font-bold mb-1">Category</span>
        <CategoryRadios
          selectedCat={selectedCatWhite}
          onChange={handleCategoryChangeWhite}
          accentClass="accent-blue-600"
          name="white-category"
        />
        <div className="mt-6">
          <span className="block font-bold mb-1">Price</span>
          <input
            type="number"
            min="0"
            max="10000"
            value={priceWhite}
            onChange={handlePriceChangeWhite}
            className="border rounded px-2 py-1 mt-2 w-full"
          />
        </div>
      </div>
    </aside>
  );
}
