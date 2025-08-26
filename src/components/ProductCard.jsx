import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import RatingStars from "./RatingStars";
import { formatCurrency } from "../utils/currency";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 flex flex-col">
      <Link to={`/product/${product.id}`} className="flex-1">
        <img src={product.image} alt={product.title} className="h-40 object-contain mx-auto" />
        <h3 className="mt-2 font-medium line-clamp-2">{product.title}</h3>
      </Link>
      <p className="mt-1 font-semibold">{formatCurrency(product.price)}</p>
      <RatingStars rating={Math.round(product.rating?.rate || 0)} />
      <button
        onClick={() => dispatch(addToCart(product))}
        className="mt-2 bg-sky-600 text-white px-3 py-2 rounded hover:bg-sky-700"
      >
        Add to Cart
      </button>
    </div>
  );
}
