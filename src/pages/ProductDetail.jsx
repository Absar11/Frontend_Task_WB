import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import RatingStars from "../components/RatingStars";
import { formatCurrency } from "../utils/currency";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const dispatch = useDispatch();

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`).then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="flex flex-col md:flex-row gap-8 px-4 py-6">
      {/* Image Section */}
      <div className="flex-1 flex justify-center md:justify-start">
        <img
          src={product.image}
          alt={product.title}
          className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 object-contain"
        />
      </div>

      {/* Details Section */}
      <div className="flex-1 flex flex-col justify-start space-y-4">
        <h2 className="text-2xl font-bold">{product.title}</h2>
        <p className="text-xl font-semibold text-sky-600">{formatCurrency(product.price)}</p>
        <RatingStars rating={Math.round(product.rating?.rate || 0)} />
        <p className="text-gray-700">{product.description}</p>
        <p className="text-sm text-slate-500">Category: {product.category}</p>

        {/* Quantity & Add to Cart */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 mt-2">
          <input
            type="number"
            min="1"
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
            className="border rounded p-2 w-24 sm:w-20"
          />
          <button
            onClick={() => dispatch(addToCart({ ...product, qty }))}
            className="bg-sky-600 text-white px-4 py-2 rounded hover:bg-sky-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
