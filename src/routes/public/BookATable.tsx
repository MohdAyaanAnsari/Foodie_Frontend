import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

import { searchAvailableTables } from "@/api/table";
import type { RestaurantTable } from "@/types/table";
import useAuth from "@/hooks/useAuth";
import LoginRequired from "../../components/loginRequired";

export const Route = createFileRoute("/public/BookATable")({
  component: BookATable,
});

// TypeScript-safe Animation Variants
const fadeInVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const formContainerVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
      staggerChildren: 0.08,
    },
  },
};

const formItemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

const gridVariants: Variants = {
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

function BookATable() {

  useEffect(() => {
    document.title = "Reservation | Foodie | Taste the Tradition"
  }, []);
  // -----------------------------
  // Search form
  // -----------------------------
  const [guests, setGuests] = useState(2);
  const [reservationDate, setReservationDate] = useState("");
  const [reservationTime, setReservationTime] = useState("");
  const [tableType, setTableType] = useState<"Silver" | "Gold" | "VIP">("Silver");
  const [durationMinutes, setDurationMinutes] = useState(120);


  const { loading: authLoading, isAuthenticated } = useAuth();
  // -----------------------------
  // Search results
  // -----------------------------
  const [tables, setTables] = useState<RestaurantTable[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // -----------------------------
  // Search available tables
  // -----------------------------
  const handleSearch = async () => {
    if (!reservationDate) {
      alert("Please select a date");
      return;
    }

    if (!reservationTime) {
      alert("Please select a time");
      return;
    }

    try {
      setLoading(true);
      setHasSearched(true);

      const response = await searchAvailableTables({
        reservationDate,
        reservationTime,
        guests,
        tableType,
        durationMinutes,
      });

      setTables(response.data);
    } catch (error) {
      console.error("Failed to search tables:", error);
      setTables([]);
      alert("Failed to fetch available tables.");
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return <LoginRequired />;
  }

  return (
    <main className="min-h-screen bg-black text-white">
      {/* ========================================
          SEARCH SECTION
      ======================================== */}
      <section className="border-b border-white/10 px-8 py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div
            variants={fadeInVariants}
            initial="hidden"
            animate="visible"
          >
            <h1 className="mb-3 text-center text-5xl font-serif">
              Find a Table
            </h1>

            <p className="mb-10 text-center text-gray-400">
              Choose your date, time and preferences to find an available table.
            </p>
          </motion.div>

          {/* Search Form with Staggered Elements */}
          <motion.div
            variants={formContainerVariants}
            initial="hidden"
            animate="visible"
            className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6"
          >
            {/* Guests */}
            <motion.select
              variants={formItemVariants}
              value={guests}
              onChange={(event) => setGuests(Number(event.target.value))}
              className="w-full rounded-lg border border-white/20 bg-zinc-900 p-3 text-white transition focus:outline-none focus:ring-2 focus:ring-white/50 sm:p-4"
            >
              <option value={2}>2 Guests</option>
              <option value={4}>4 Guests</option>
              <option value={6}>6 Guests</option>
              <option value={8}>8 Guests</option>
            </motion.select>

            {/* Date */}
            <motion.input
              variants={formItemVariants}
              type="date"
              value={reservationDate}
              onChange={(event) => setReservationDate(event.target.value)}
              className="w-full rounded-lg border border-white/20 bg-zinc-900 p-3 text-white transition focus:outline-none focus:ring-2 focus:ring-white/50 sm:p-4"
            />

            {/* Time */}
            <motion.input
              variants={formItemVariants}
              type="time"
              value={reservationTime}
              onChange={(event) => setReservationTime(event.target.value)}
              className="w-full rounded-lg border border-white/20 bg-zinc-900 p-3 text-white transition focus:outline-none focus:ring-2 focus:ring-white/50 sm:p-4"
            />

            {/* Table Type */}
            <motion.select
              variants={formItemVariants}
              value={tableType}
              onChange={(event) =>
                setTableType(event.target.value as "Silver" | "Gold" | "VIP")
              }
              className="w-full rounded-lg border border-white/20 bg-zinc-900 p-3 text-white transition focus:outline-none focus:ring-2 focus:ring-white/50 sm:p-4"
            >
              <option value="Silver">Silver</option>
              <option value="Gold">Gold</option>
              <option value="VIP">VIP</option>
            </motion.select>

            {/* Duration */}
            <motion.select
              variants={formItemVariants}
              value={durationMinutes}
              onChange={(event) => setDurationMinutes(Number(event.target.value))}
              className="w-full rounded-lg border border-white/20 bg-zinc-900 p-3 text-white transition focus:outline-none focus:ring-2 focus:ring-white/50 sm:p-4"
            >
              <option value={60}>1 Hour</option>
              <option value={90}>1.5 Hours</option>
              <option value={120}>2 Hours</option>
            </motion.select>

            {/* Search Button */}
            <motion.button
              variants={formItemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSearch}
              disabled={loading}
              className="w-full cursor-pointer rounded-lg bg-white p-3 font-semibold text-black transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50 sm:p-4"
            >
              {loading ? "Searching..." : "Find Table"}
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ========================================
          AVAILABLE TABLES
      ======================================== */}
      <section className="mx-auto max-w-6xl px-8 py-16">
        <div className="mb-8">
          <h2 className="text-3xl font-serif">Available Tables</h2>

          {hasSearched && !loading && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-2 text-gray-400"
            >
              {tables.length > 0
                ? `${tables.length} table${tables.length > 1 ? "s" : ""} available`
                : "No tables available for your selected time."}
            </motion.p>
          )}
        </div>

        <AnimatePresence mode="wait">
          {/* Loading State */}
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="rounded-xl border border-white/10 p-10 text-center"
            >
              <p className="text-gray-400">Searching available tables...</p>
            </motion.div>
          )}

          {/* Initial State */}
          {!loading && !hasSearched && (
            <motion.div
              key="initial"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="rounded-xl border border-white/10 p-10 text-center"
            >
              <p className="text-gray-400">
                Select your preferences and search for available tables.
              </p>
            </motion.div>
          )}

          {/* No Results State */}
          {!loading && hasSearched && tables.length === 0 && (
            <motion.div
              key="no-results"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="rounded-xl border border-white/10 p-10 text-center"
            >
              <h3 className="text-xl font-semibold">No tables available</h3>
              <p className="mt-2 text-gray-400">
                Try another time, date or table type.
              </p>
            </motion.div>
          )}

          {/* Tables Grid */}
          {!loading && tables.length > 0 && (
            <motion.div
              key="tables-grid"
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {tables.map((table) => (
                <motion.div
                  key={table.id}
                  variants={cardVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative aspect-4/3 cursor-pointer overflow-hidden rounded-lg"
                >
                  {/* Background Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage: `url(${table.image})`,
                    }}
                  />

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent" />

                  {/* Availability Badge */}
                  <div className="absolute right-5 top-5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">
                    Available
                  </div>

                  {/* Content */}
                  <div className="relative flex h-full flex-col justify-end p-6">
                    <span className="mb-2 text-sm uppercase tracking-[0.25em] text-gray-300">
                      {table.type}
                    </span>

                    <h3 className="text-3xl font-serif">
                      Table #{table.table_number}
                    </h3>

                    <p className="mt-2 text-gray-300">
                      Perfect for{" "}
                      <span className="font-semibold text-white">
                        {table.seats} {table.seats > 1 ? "Guests" : "Guest"}
                      </span>
                    </p>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      className="mt-6 w-full cursor-pointer rounded-lg bg-white py-3 font-semibold text-black transition hover:bg-gray-200"
                    >
                      Reserve Table
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}