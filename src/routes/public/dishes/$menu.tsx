import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { addToCart, getCart } from "@/api/cart";
import { toast } from "sonner";

import type { Dishes } from "#/types/dishes";
import type { CartItem } from "#/types/cart";
import CartControls from "#/components/cartControls";

import { categoryApiMap } from "../Menu";

export const Route = createFileRoute("/public/dishes/$menu")({
    component: DishesPage,
});

function DishesPage() {
    const { menu } = Route.useParams();

    const userId = 2;

    const [dishes, setDishes] = useState<Dishes[]>([]);
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchCartItems = async () => {
        try {
            const res = await getCart(userId);
            setCartItems(res.data);
        } catch (err) {
            console.error("Failed to fetch cart:", err);
        }
    };

    const handleAddToCart = async (dishId: number) => {
        await toast.promise(
            addToCart({
                user_id: userId,
                dish_id: dishId,
                quantity: 1,
            }),
            {
                loading: "Adding dish to cart...",
                success: (res) => res?.message || "Dish added to cart!",
                error: "Failed to add dish to cart",
            }
        );

        // Refresh cart so Add button becomes +/- controls
        await fetchCartItems();
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                const apiFunction =
                    categoryApiMap[menu as keyof typeof categoryApiMap];

                if (!apiFunction) {
                    throw new Error("Category API not found");
                }

                const [dishData, cartRes] = await Promise.all([
                    apiFunction(),
                    getCart(userId),
                ]);

                setDishes(dishData);
                setCartItems(cartRes.data);
            } catch (err) {
                console.error(err);
                setError("Failed to load dishes");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [menu]);

    if (loading) return <h1>Loading...</h1>;
    if (error) return <h1>{error}</h1>;

    return (
        <main className="min-h-screen bg-black text-white p-8 md:p-16">
            <h1 className="text-5xl font-serif mb-4 text-center">
                {menu} Dishes
            </h1>

            <p className="text-gray-400 text-center mb-12 max-w-md mx-auto font-light">
                Explore our exceptional selection of {menu.toLowerCase()} dishes.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dishes.map((dish) => {
                    const cartItem = cartItems.find(
                        (item) => item.dish_id === dish.id
                    );

                    return (
                        <div
                            key={dish.id}
                            className="relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer group"
                        >
                            {/* Dish Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                style={{
                                    backgroundImage: `url(${dish.image_url})`,
                                }}
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

                            {/* Dish Information */}
                            <div className="relative h-full flex flex-col justify-end p-6">
                                <span className="text-sm font-medium text-gray-300 mb-1">
                                    ₹{dish.price}
                                </span>

                                <h3 className="text-2xl font-bold font-serif mb-2 tracking-wide group-hover:text-gray-200 transition-colors">
                                    {dish.name}
                                </h3>

                                <p className="text-xs text-gray-400 line-clamp-2 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    {dish.description}
                                </p>

                                <CartControls
                                    userId={userId}
                                    dishId={dish.id}
                                    cartItemId={cartItem?.cart_item_id}
                                    quantity={cartItem?.quantity ?? 0}
                                    onChange={(newQty, cartItemId) => {
                                        setCartItems((prev) => {
                                            if (newQty === 0) {
                                                return prev.filter(
                                                    (item) => item.cart_item_id !== cartItemId
                                                );
                                            }

                                            const existing = prev.find(
                                                (item) => item.dish_id === dish.id
                                            );

                                            if (existing) {
                                                return prev.map((item) =>
                                                    item.dish_id === dish.id
                                                        ? {
                                                            ...item,
                                                            quantity: newQty,
                                                            total_price: item.unit_price * newQty,
                                                        }
                                                        : item
                                                );
                                            }

                                            return [
                                                ...prev,
                                                {
                                                    cart_id: 0, // temporary value
                                                    cart_item_id: cartItemId!,
                                                    dish_id: dish.id,
                                                    name: dish.name,
                                                    description: dish.description,
                                                    image_url: dish.image_url,
                                                    quantity: newQty,
                                                    unit_price: Number(dish.price),
                                                    total_price: Number(dish.price) * newQty,
                                                },
                                            ];
                                        });
                                    }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </main>
    );
}