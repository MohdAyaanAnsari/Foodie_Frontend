import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getCart } from "@/api/cart";
import { type CartItem } from "#/types/cart";

export const Route = createFileRoute("/public/Cart")({
  component: Cart,
});

function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCart = async () => {
      try {
        setLoading(true);

        // Hardcoded user ID for testing
        const res = await getCart(2);

        setCartItems(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load cart");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const subtotal = cartItems.reduce(
  (acc, item) => acc + parseFloat(item.total_price as any),
  0
);

  if (loading) return <h1>Loading...</h1>;

  if (error) return <h1>{error}</h1>;

  return (
    <main className="min-h-screen bg-black text-white p-8 md:p-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-serif mb-12">Your Cart</h1>

        {cartItems.length === 0 ? (
          <div className="text-center text-gray-400 py-20">
            Your cart is empty.
          </div>
        ) : (
          <>
            <div className="space-y-6 mb-12">
              {cartItems.map((item) => (
                <div
                  key={item.cart_item_id}
                  className="flex justify-between items-center border-b border-white/10 pb-6"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />

                    <div>
                      <h3 className="text-lg font-bold">
                        {item.name}
                      </h3>

                      <p className="text-sm text-gray-400">
                        {item.description}
                      </p>

                      <p className="text-sm text-gray-400 mt-1">
                        Qty: {item.quantity}
                      </p>

                      <p className="text-sm text-gray-400">
                        ₹{item.unit_price}
                      </p>
                    </div>
                  </div>

                  <span className="font-bold text-lg">
                    ₹{item.total_price}
                  </span>
                </div>
              ))}
            </div>

            <div className="bg-white/5 p-8 rounded-lg">
              <div className="flex justify-between mb-4">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between mb-8 font-bold text-xl">
                <span>Total</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>

              <button className="w-full bg-white text-black py-4 font-bold hover:bg-gray-200 transition">
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}