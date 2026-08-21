import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { addToCart } from "@/api/cart";

import type { Dishes } from "#/types/dishes";
import { categoryApiMap } from "../Menu";

export const Route = createFileRoute("/public/dishes/$menu")({
    component: DishesPage,
});

function DishesPage() {
    const { menu } = Route.useParams(); // because route is $menu

    const [dishes, setDishes] = useState<Dishes[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    const handleAddToCart = async (dishId: number) => {
        try {
            // Replace this with your auth state
            const userId = 2;

            const res = await addToCart({
                user_id: userId,
                dish_id: dishId,
                quantity: 1,
            });

            console.log(res.message);
            alert("Dish added to cart!");
        } catch (err) {
            console.error(err);
            alert("Failed to add dish to cart");
        }
    };

    useEffect(() => {
        const fetchDishes = async () => {
            try {
                setLoading(true);

                console.log("Menu:", menu);

                const apiFunction =
                    categoryApiMap[menu as keyof typeof categoryApiMap];

                console.log("API Function:", apiFunction);

                if (!apiFunction) {
                    throw new Error("Category API not found");
                }

                const data = await apiFunction();

                // console.log("Fetched Data:", data);
                // console.log("Is Array:", Array.isArray(data));

                setDishes(data);
            } catch (err) {
                console.error(err);
                setError("Failed to load dishes");
            } finally {
                setLoading(false);
            }
        };

        fetchDishes();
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
                {dishes.map((dish) => (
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
                            {/* Price */}
                            <span className="text-sm font-medium text-gray-300 mb-1">
                                ₹{dish.price}
                            </span>

                            {/* Dish Name */}
                            <h3 className="text-2xl font-bold font-serif mb-2 tracking-wide group-hover:text-gray-200 transition-colors">
                                {dish.name}
                            </h3>

                            {/* Description */}
                            <p className="text-xs text-gray-400 line-clamp-2 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                {dish.description}
                            </p>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleAddToCart(dish.id);
                                }}
                                className="mt-2 w-full rounded-md bg-white text-black py-2 font-semibold hover:bg-gray-200 transition"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}