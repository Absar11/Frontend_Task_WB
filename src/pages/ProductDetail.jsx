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

  if (!product) return <p>Loading...</p>;

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <img src={product.image} alt={product.title} className="h-80 object-contain mx-auto" />
      <div>
        <h2 className="text-2xl font-bold">{product.title}</h2>
        <p className="mt-2 text-lg font-semibold">{formatCurrency(product.price)}</p>
        <RatingStars rating={Math.round(product.rating?.rate || 0)} />
        <p className="mt-4">{product.description}</p>
        <p className="mt-2 text-sm text-slate-500">Category: {product.category}</p>

        <div className="mt-4 flex items-center gap-2">
          <input type="number" value={qty} onChange={e => setQty(Number(e.target.value))} className="border rounded p-1 w-20" />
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
