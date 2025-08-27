import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import RatingStars from "./RatingStars";
import { formatCurrency } from "../utils/currency";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 flex flex-col hover:shadow-md transition-shadow duration-200 self-start">
      <Link to={`/product/${product.id}`} className="flex flex-col flex-grow">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 sm:h-48 md:h-56 w-full object-contain mx-auto"
        />
        
        <h3 className="mt-2 font-medium line-clamp-2 text-sm sm:text-base md:text-lg h-12 sm:h-14 md:h-16 overflow-hidden">
          {product.title}
        </h3>
      </Link>

      <p className="mt-2 font-semibold text-sm sm:text-base">{formatCurrency(product.price)}</p>

      <div className="mt-1">
        <RatingStars rating={Math.round(product.rating?.rate || 0)} />
      </div>

      <button
        onClick={() => dispatch(addToCart(product))}
        className="mt-3 w-full bg-sky-600 text-white px-3 py-2 rounded hover:bg-sky-700 transition-colors duration-200"
      >
        Add to Cart
      </button>
    </div>
  );
}

