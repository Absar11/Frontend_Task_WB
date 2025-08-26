import { useDispatch, useSelector } from "react-redux";
import { updateQuantity, removeFromCart } from "../store/cartSlice";
import { formatCurrency } from "../utils/currency";

export default function Cart() {
  const items = useSelector(s => s.cart.items);
  const dispatch = useDispatch();
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal > 0 ? 9.99 : 0;
  const tax = +(subtotal * 0.08).toFixed(2);
  const total = +(subtotal + shipping + tax).toFixed(2);

  if (!items || items.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Your Cart</h2>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-xl font-semibold">Shopping Cart</h2>
        {items.map(item => (
          <div key={item.id} className="flex items-center gap-4 bg-white p-4 rounded shadow-sm">
            <img src={item.image} alt={item.title} className="w-24 h-24 object-contain" />
            <div className="flex-1">
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-sm text-slate-500">{item.category}</p>
              <p className="mt-2 font-semibold">{formatCurrency(item.price)}</p>
            </div>

            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => dispatch(updateQuantity({ id: item.id, qty: Math.max(1, item.qty - 1) }))}
                  className="px-2 py-1 border rounded"
                >
                  -
                </button>
                <input
                  type="number"
                  value={item.qty}
                  min={1}
                  onChange={e => {
                    const val = Number(e.target.value) || 1;
                    dispatch(updateQuantity({ id: item.id, qty: Math.max(1, val) }));
                  }}
                  className="w-16 text-center border rounded p-1"
                />
                <button
                  onClick={() => dispatch(updateQuantity({ id: item.id, qty: item.qty + 1 }))}
                  className="px-2 py-1 border rounded"
                >
                  +
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="text-sm text-red-600 underline"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <aside className="bg-white p-4 rounded shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
        <div className="flex justify-between py-1">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between py-1">
          <span>Shipping</span>
          <span>{formatCurrency(shipping)}</span>
        </div>
        <div className="flex justify-between py-1">
          <span>Tax (8%)</span>
          <span>{formatCurrency(tax)}</span>
        </div>
        <div className="border-t my-3"></div>
        <div className="flex justify-between font-semibold text-lg">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>

        <button className="mt-4 w-full bg-sky-600 text-white px-4 py-2 rounded hover:bg-sky-700">
          Proceed to Checkout
        </button>

        <button
          onClick={() => {
            items.forEach(i => dispatch(removeFromCart(i.id)));
          }}
          className="mt-3 w-full border rounded py-2"
        >
          Clear Cart
        </button>
      </aside>
    </div>
  );
}
