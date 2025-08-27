import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, fetchCategories } from "../store/productSlice";
import Sidebar from "../components/Sidebar";
import ProductCard from "../components/ProductCard";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function Home() {
  const dispatch = useDispatch();
  const { items: products, categories, status } = useSelector(
    (state) => state.products
  );
  const [filter, setFilter] = useState({ category: "", maxPrice: 200 });
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const searchQuery = params.get("q")?.toLowerCase() || "";

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const filtered = products.filter((p) => {
    const matchesCategory = !filter.category || p.category === filter.category;
    const matchesPrice = p.price <= filter.maxPrice;
    const matchesSearch =
      !searchQuery ||
      (p.name && p.name.toLowerCase().includes(searchQuery)) ||
      (p.description && p.description.toLowerCase().includes(searchQuery));

    return matchesCategory && matchesPrice && matchesSearch;
  });

  if (status === "loading")
    return <p className="text-center py-10">Loading products...</p>;
  if (status === "failed")
    return <p className="text-center py-10">Failed to load products.</p>;

  return (
    <div className="flex flex-col md:flex-row gap-6 px-4 py-6">
      {/* Sidebar */}
      <div className="flex-shrink-0 w-full md:w-72">
        <Sidebar categories={categories} onFilterChange={setFilter} />
      </div>

      {/* Product Grid */}
      <main className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.length > 0 ? (
          filtered.map((p) => <ProductCard key={p.id} product={p} />)
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-20 w-full">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
              alt="No products"
              className="w-48 sm:w-64 h-48 sm:h-64"
            />
            <h2 className="mt-4 text-2xl font-bold text-gray-700 text-center">
              Oops! No products found
            </h2>
            <p className="mt-2 text-gray-500 text-center max-w-sm">
              We couldn’t find any products matching your search. Try adjusting
              your filters or search terms.
            </p>
            <button
              onClick={() => navigate("/")}
              className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              View All Products
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
