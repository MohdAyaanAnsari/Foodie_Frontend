import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import {
  addToCart,
  removeCartItem,
  updateCartItem,
} from "@/api/cart";

interface CartControlsProps {
  userId: number;
  dishId: number;
  cartItemId?: number;
  quantity?: number;
  onChange?: (
    quantity: number,
    cartItemId?: number
  ) => void;
}

export default function CartControls({
  userId,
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
          user_id: userId,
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
          error: "Failed to update quantity",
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

  if (qty === 0) {
    return (
      <button
        disabled={loading}
        onClick={handleAdd}
        className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-200 disabled:opacity-60"
      >
        <ShoppingCart size={18} />
        <span>Add to Cart</span>
      </button>
    );
  }

  return (
    <div className="mt-4 flex h-11 w-full max-w-[130px] items-center justify-between rounded-lg backdrop-blur-sm">
      <button
        disabled={loading}
        onClick={handleMinus}
        className="flex h-full w-11 items-center justify-center rounded-l-lg border border-white/30 transition hover:bg-white hover:text-black disabled:opacity-50"
      >
        <Minus size={18} />
      </button>

      <span className="flex-1 text-center text-lg font-bold">
        {qty}
      </span>

      <button
        disabled={loading}
        onClick={handleAdd}
        className="flex h-full w-11 items-center justify-center rounded-r-lg border border-white/30 transition hover:bg-white hover:text-black disabled:opacity-50"
      >
        <Plus size={18} />
      </button>
    </div>
  );
}