import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, fetchCategories } from "../store/productSlice";
import Sidebar from "../components/Sidebar";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const dispatch = useDispatch();
  const { items: products, categories, status } = useSelector(
    (state) => state.products
  );
  const [filter, setFilter] = useState({ category: "", maxPrice: 200 });

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const filtered = products.filter(
    (p) =>
      (!filter.category || p.category === filter.category) &&
      p.price <= filter.maxPrice
  );

  if (status === "loading") return <p>Loading products...</p>;
  if (status === "failed") return <p>Failed to load products.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <Sidebar categories={categories} onFilterChange={setFilter} />
      <main className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </main>
    </div>
  );
}
