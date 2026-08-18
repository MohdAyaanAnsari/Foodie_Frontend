import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { getCategories } from "../../api/category";
import type { Category } from "../../types/category";

import {
  getIndianDishes,
  getChineseDishes,
  getItalianDishes,
  getJapaneseDishes,
  getKoreanDishes,
  getMexicanDishes,
} from "../../api/dishes";

export const Route = createFileRoute("/public/Menu")({
  component: MenuCategories,
});

export const categoryApiMap = {
  Indian: getIndianDishes,
  Chinese: getChineseDishes,
  Italian: getItalianDishes,
  Japanese: getJapaneseDishes,
  Korean: getKoreanDishes,
  Mexican: getMexicanDishes,
};

function MenuCategories() {
  const [allCategories, setAllCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;
  const totalPages = Math.ceil(allCategories.length / itemsPerPage);

  const navigate = useNavigate();

  const paginatedCategories = allCategories.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);

        const categories = await getCategories();
        setAllCategories(categories);
      } catch (err) {
        console.error(err);
        setError("Failed to load categories");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);

    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 50);
  };

  if (loading) return <div>Loading...</div>;

  if (error) return <div>{error}</div>;

  return (
    <main className="min-h-screen bg-black text-white p-8 md:p-16">
      <h1 className="text-5xl font-serif mb-4 text-center">
        Menu Categories
      </h1>

      <p className="text-gray-400 text-center mb-12">
        Select a category to explore our dishes.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedCategories.map((category) => (
          <div
            key={category.id}
            className="relative aspect-4/3 overflow-hidden rounded-lg cursor-pointer group"
            onClick={() =>
              navigate({
                to: "/public/dishes/$menu",
                params: {
                  menu: category.name, // MUST match $menu
                },
              })
            }
          >
            <div
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition"
              style={{
                backgroundImage: `url(${category.image})`,
              }}
            />

            <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent" />

            <div className="relative h-full flex flex-col justify-end p-6">
              <span>{category.itemCount}</span>

              <h3 className="text-2xl font-bold">
                {category.name}
              </h3>

              <p>{category.description}</p>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-10 flex justify-center gap-5">
          <button
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
          >
            Previous
          </button>

          <span>
            {currentPage} / {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}