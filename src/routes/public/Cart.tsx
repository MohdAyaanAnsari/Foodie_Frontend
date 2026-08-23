import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getCart } from "@/api/cart";
import { type CartItem } from "#/types/cart";
import CartControls from "#/components/cartControls";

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
    (acc, item) =>
      acc + Number(item.unit_price) * Number(item.quantity),
    0
  );

  if (loading) return <h1>Loading...</h1>;

  if (error) return <h1>{error}</h1>;

  return (
    <main className="min-h-screen bg-black text-white p-4 sm:p-8 md:p-16">
  <div className="max-w-4xl mx-auto">
    <h1 className="text-2xl sm:text-4xl font-serif mb-6 sm:mb-12">Your Cart</h1>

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
              className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-6 gap-4"
            >
              {/* Left Details Group */}
              <div className="flex items-start sm:items-center gap-4 flex-1 min-w-0">
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-bold truncate">
                    {item.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-400 line-clamp-1 mb-1">
                    {item.description}
                  </p>

                  <p className="text-xs sm:text-sm text-gray-400 whitespace-nowrap">
                    ₹{item.unit_price} each
                  </p>

                  {/* Quantity Controls - Placed here on mobile for tight packing */}
                  <div className="mt-2 w-32">
                    <CartControls
                      userId={2}
                      dishId={item.dish_id}
                      cartItemId={item.cart_item_id}
                      quantity={item.quantity}
                      onChange={(newQty) => {
                        if (newQty === 0) {
                          setCartItems((prev) =>
                            prev.filter(
                              (cartItem) =>
                                cartItem.cart_item_id !== item.cart_item_id
                            )
                          );
                        } else {
                          setCartItems((prev) =>
                            prev.map((cartItem) =>
                              cartItem.cart_item_id === item.cart_item_id
                                ? {
                                    ...cartItem,
                                    quantity: newQty,
                                    total_price: Number(cartItem.unit_price) * newQty,
                                  }
                                : cartItem
                            )
                          );
                        }
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Price Tag - Placed at top-right on mobile or right-aligned on desktop */}
              <div className="flex sm:flex-col items-center justify-between sm:items-end shrink-0 border-t border-white/5 pt-3 sm:border-0 sm:pt-0">
                <span className="text-xs text-gray-400 sm:hidden">Total Price</span>
                <span className="font-bold text-base sm:text-lg whitespace-nowrap">
                  ₹{(
                    Number(item.unit_price) * Number(item.quantity)
                  ).toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Checkout Summary */}
        <div className="bg-white/5 p-6 sm:p-8 rounded-2xl">
          <div className="flex justify-between mb-4 text-sm sm:text-base">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mb-8 font-bold text-lg sm:text-xl">
            <span>Total</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>

          <button className="w-full bg-white text-black py-3.5 sm:py-4 font-bold rounded-xl hover:bg-gray-200 transition">
            Proceed to Checkout
          </button>
        </div>
      </>
    )}
  </div>
</main>
  );
}