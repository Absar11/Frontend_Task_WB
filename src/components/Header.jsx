import { ShoppingCart, User, Search } from "lucide-react";
import { useSelector } from "react-redux";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Header() {
  const cartItems = useSelector((s) => s.cart.items);
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [q, setQ] = useState(params.get("q") || "");

  useEffect(() => {
    setQ(params.get("q") || "");
  }, [params]);

  function onSearch(e) {
    e.preventDefault();
    const search = new URLSearchParams(params);
    if (q) search.set("q", q);
    else search.delete("q");
    navigate("/?" + search.toString());
  }

  return (
    <header className="bg-blue-600 text-white shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          Whatbytes
        </Link>

        {/* Search Form */}
        <form onSubmit={onSearch} className="flex-1 mx-6">
          <div className="relative w-full max-w-md mx-auto">
            <Search className="absolute left-3 top-2.5 text-white" size={18} />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search for products..."
              className="w-full pl-10 pr-3 py-2 rounded-md text-black focus:outline-none"
            />
          </div>
        </form>

        {/* Cart and User */}
        <div className="flex items-center gap-4">
          <Link
            to="/cart"
            className="relative flex items-center gap-2 bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-md"
          >
            <ShoppingCart size={18} />
            <span>Cart</span>
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartItems.reduce((s, i) => s + i.qty, 0)}
              </span>
            )}
          </Link>
          <div className="p-2 rounded-full bg-blue-700 hover:bg-blue-800">
            <User size={18} />
          </div>
        </div>
      </div>
    </header>
  );
}
