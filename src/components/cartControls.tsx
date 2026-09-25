import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import {
  addToCart,
  removeCartItem,
  updateCartItem,
} from "@/api/cart";

interface CartControlsProps {
  dishId: number;
  cartItemId?: number;
  quantity?: number;
  onChange?: (
    quantity: number,
    cartItemId?: number
  ) => void;
}

export default function CartControls({
  dishId,
  cartItemId,
  quantity = 0,
  onChange,
}: CartControlsProps) {
  const [qty, setQty] = useState(quantity);
  const [currentCartItemId, setCurrentCartItemId] =
    useState<number | undefined>(cartItemId);
  const [loading, setLoading] = useState(false);

  // Sync with parent state
  useEffect(() => {
    setQty(quantity);
  }, [quantity]);

  useEffect(() => {
    setCurrentCartItemId(cartItemId);
  }, [cartItemId]);

  const handleAdd = async () => {
    if (loading) return;

    try {
      setLoading(true);

      // First Add
      if (!currentCartItemId) {
        const promise = addToCart({
          dish_id: dishId,
          quantity: 1,
        });

        toast.promise(promise, {
          loading: "Adding to cart...",
          success: "Dish added to cart",
          error: "Failed to add dish",
        });

        const response = await promise;

        const item = response.data.find(
          (cartItem: any) =>
            Number(cartItem.dish_id) === Number(dishId)
        );

        if (!item) {
          throw new Error("Cart item not found");
        }

        const newQty = Number(item.quantity);
        const newCartItemId = Number(item.cart_item_id);

        setQty(newQty);
        setCurrentCartItemId(newCartItemId);

        onChange?.(newQty, newCartItemId);

        return;
      }

      // Increase quantity
      const newQty = qty + 1;

      await toast.promise(
        updateCartItem(currentCartItemId, newQty),
        {
          loading: "Increasing quantity...",
          success: "Quantity increased",
          error: (error) =>
            error?.response?.status === 401
              ? "Please login to update your cart"
              : "Failed to update quantity",
        }
      );

      setQty(newQty);
      onChange?.(newQty, currentCartItemId);
    } catch (error: any) {
      // console.error("ADD TO CART ERROR:", error);

      if (error?.response?.status === 401) {
        toast.error("Please login to continue");
        return;
      }

      toast.error("Failed to add dish");

    } finally {
      setLoading(false);
    }
  };

  const handleMinus = async () => {
    if (
      loading ||
      !currentCartItemId ||
      qty === 0
    )
      return;

    try {
      setLoading(true);

      if (qty === 1) {
        await toast.promise(
          removeCartItem(currentCartItemId),
          {
            loading: "Removing...",
            success: "Removed from cart",
            error: "Failed to remove",
          }
        );

        setQty(0);
        setCurrentCartItemId(undefined);

        onChange?.(0, undefined);

        return;
      }

      const newQty = qty - 1;

      await toast.promise(
        updateCartItem(currentCartItemId, newQty),
        {
          loading: "Updating...",
          success: "Quantity updated",
          error: "Failed to update",
        }
      );

      setQty(newQty);

      onChange?.(newQty, currentCartItemId);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 h-11 w-full">
      <AnimatePresence mode="wait" initial={false}>
        {qty === 0 ? (
          <motion.button
            key="add-button"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            onClick={handleAdd}
            className="flex h-full w-full items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-200 disabled:opacity-60 cursor-pointer"
          >
            <ShoppingCart size={18} />
            <span>Add to Cart</span>
          </motion.button>
        ) : (
          <motion.div
            key="quantity-controls"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex h-full w-full max-w-32.5 items-center justify-between rounded-lg backdrop-blur-sm"
          >
            <motion.button
              whileTap={{ scale: 0.85 }}
              disabled={loading}
              onClick={handleMinus}
              className="flex h-full w-11 items-center justify-center rounded-l-lg border border-white/30 transition hover:bg-white hover:text-black disabled:opacity-50 cursor-pointer"
            >
              <Minus size={18} />
            </motion.button>

            {/* Animated counter number */}
            <div className="flex-1 text-center overflow-hidden h-full flex items-center justify-center">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={qty}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="text-lg font-bold block"
                >
                  {qty}
                </motion.span>
              </AnimatePresence>
            </div>

            <motion.button
              whileTap={{ scale: 0.85 }}
              disabled={loading}
              onClick={handleAdd}
              className="flex h-full w-11 items-center justify-center rounded-r-lg border border-white/30 transition hover:bg-white hover:text-black disabled:opacity-50 cursor-pointer"
            >
              <Plus size={18} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}