import { useEffect, useState } from "react";
import {
  Minus,
  Plus,
  ShoppingCart,
} from "lucide-react";
import { toast } from "sonner";

import {
  addToCart,
  getCart,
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


  /*
  |--------------------------------------------------------------------------
  | FETCH CURRENT CART ITEM
  |--------------------------------------------------------------------------
  */

  useEffect(() => {

    const fetchCartQuantity = async () => {

      try {

        const response = await getCart(userId);

        const cartItem = response.data.find(
          (item) => item.dish_id === dishId
        );

        if (cartItem) {

          const currentQuantity =
            Number(cartItem.quantity);

          const currentItemId =
            Number(cartItem.cart_item_id);

          setQty(currentQuantity);

          setCurrentCartItemId(currentItemId);

          onChange?.(
            currentQuantity,
            currentItemId
          );

        } else {

          setQty(0);
          setCurrentCartItemId(undefined);

          onChange?.(0, undefined);
        }

      } catch (error) {

        console.error(
          "Failed to fetch cart:",
          error
        );
      }
    };


    fetchCartQuantity();

  }, [userId, dishId]);


  /*
  |--------------------------------------------------------------------------
  | ADD / INCREASE
  |--------------------------------------------------------------------------
  */

  const handleAdd = async () => {
  if (loading) return;

  try {
    setLoading(true);

    const promise = addToCart({
      user_id: userId,
      dish_id: dishId,
      quantity: 1,
    });

    toast.promise(promise, {
      loading:
        qty === 0
          ? "Adding to cart..."
          : "Increasing quantity...",

      success:
        qty === 0
          ? "Dish added to cart"
          : "Quantity increased",

      error: "Failed to update cart",
    });

    const response = await promise;

    // Find THIS dish in the updated cart
    const updatedItem = response.data.find(
      (item) =>
        Number(item.dish_id) === Number(dishId)
    );

    if (!updatedItem) {
      throw new Error(
        "Updated cart item not found"
      );
    }

    const newQty = Number(
      updatedItem.quantity
    );

    const newCartItemId = Number(
      updatedItem.cart_item_id
    );

    // IMPORTANT: update both states
    setQty(newQty);

    setCurrentCartItemId(
      newCartItemId
    );

    // Notify parent
    onChange?.(
      newQty,
      newCartItemId
    );

  } catch (error) {
    console.error(
      "Add cart error:",
      error
    );
  } finally {
    setLoading(false);
  }
};


  /*
  |--------------------------------------------------------------------------
  | MINUS
  |--------------------------------------------------------------------------
  */

  const handleMinus = async () => {
  if (
    loading ||
    qty === 0 ||
    !currentCartItemId
  ) {
    return;
  }

  try {
    setLoading(true);

    // Quantity = 1 → remove completely
    if (qty === 1) {
      await toast.promise(
        removeCartItem(
          currentCartItemId
        ),
        {
          loading:
            "Removing from cart...",

          success:
            "Dish removed from cart",

          error:
            "Failed to remove dish",
        }
      );

      setQty(0);

      setCurrentCartItemId(
        undefined
      );

      onChange?.(
        0,
        undefined
      );

      return;
    }

    // Quantity > 1 → decrease
    const newQty = qty - 1;

    await toast.promise(
      updateCartItem(
        currentCartItemId,
        newQty
      ),
      {
        loading:
          "Decreasing quantity...",

        success:
          "Quantity decreased",

        error:
          "Failed to decrease quantity",
      }
    );

    setQty(newQty);

    // ID DOES NOT CHANGE
    onChange?.(
      newQty,
      currentCartItemId
    );

  } catch (error) {
    console.error(
      "Minus cart error:",
      error
    );
  } finally {
    setLoading(false);
  }
};


  /*
  |--------------------------------------------------------------------------
  | ZERO QUANTITY
  |--------------------------------------------------------------------------
  */

  if (qty === 0) {

    return (
      <button
        disabled={loading}
        onClick={handleAdd}
        className="mt-4 flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-200 disabled:opacity-60"
      >

        <ShoppingCart size={18} />

        <span>
          Add to Cart
        </span>

      </button>
    );
  }


  /*
  |--------------------------------------------------------------------------
  | QUANTITY CONTROLS
  |--------------------------------------------------------------------------
  */

  return (
    <div className="mt-4 flex h-11 w-full max-w-[130px] shrink-0 items-center justify-between rounded-lg backdrop-blur-sm">

      <button
        disabled={loading}
        onClick={handleMinus}
        className="flex h-full w-11 shrink-0 items-center justify-center border border-white/30 rounded-l-lg transition hover:bg-white hover:text-black cursor-pointer disabled:opacity-50"
      >

        <Minus size={18} />

      </button>


      <span className="flex-1 select-none text-center text-lg font-bold">
        {qty}
      </span>


      <button
        disabled={loading}
        onClick={handleAdd}
        className="flex h-full w-11 shrink-0 items-center justify-center rounded-r-lg transition border border-white/30 hover:bg-white hover:text-black cursor-pointer  disabled:opacity-50"
      >

        <Plus size={18} />

      </button>

    </div>
  );
}