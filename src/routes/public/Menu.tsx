import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence, type Variants } from "framer-motion";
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

// TypeScript-safe Animation Variants
const headerVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const gridContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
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

  useEffect(()=>{
    document.title = "Categories | Foodie | Taste the Tradition"
  },[]);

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

  if (loading) return <div className="min-h-screen bg-black text-white p-8">Loading...</div>;

  if (error) return <div className="min-h-screen bg-black text-white p-8">{error}</div>;

  return (
    <main className="min-h-screen bg-black text-white p-8 md:p-16">
      {/* Animated Header Section */}
      <motion.div
        variants={headerVariants}
        initial="hidden"
        animate="visible"
        className="text-center"
      >
        <h1 className="text-5xl font-serif mb-4">
          Menu Categories
        </h1>

        <p className="text-gray-400 mb-12">
          Select a category to explore our dishes.
        </p>
      </motion.div>

      {/* Animated Card Grid with AnimatePresence for Page Switches */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          variants={gridContainerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {paginatedCategories.map((category) => (
            <motion.div
              key={category.id}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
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
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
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
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex justify-center items-center gap-5"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
          >
            Previous
          </motion.button>

          <span>
            {currentPage} / {totalPages}
          </span>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
          >
            Next
          </motion.button>
        </motion.div>
      )}
    </main>
  );
}