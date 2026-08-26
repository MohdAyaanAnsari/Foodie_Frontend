import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { searchAvailableTables } from "@/api/table";

import type {
  RestaurantTable,
} from "@/types/table";

export const Route = createFileRoute("/public/BookATable")({
  component: BookATable,
});


function BookATable() {

  // -----------------------------
  // Search form
  // -----------------------------

  const [guests, setGuests] = useState(2);

  const [reservationDate, setReservationDate] =
    useState("");

  const [reservationTime, setReservationTime] =
    useState("");

  const [tableType, setTableType] =
    useState<"Silver" | "Gold" | "VIP">("Silver");

  const [durationMinutes, setDurationMinutes] =
    useState(120);


  // -----------------------------
  // Search results
  // -----------------------------

  const [tables, setTables] =
    useState<RestaurantTable[]>([]);

  const [loading, setLoading] =
    useState(false);

  const [hasSearched, setHasSearched] =
    useState(false);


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

      console.error(
        "Failed to search tables:",
        error
      );

      setTables([]);

      alert(
        "Failed to fetch available tables."
      );

    } finally {

      setLoading(false);

    }
  };


  return (

    <main className="min-h-screen bg-black text-white">


      {/* ========================================
          SEARCH SECTION
      ======================================== */}

      <section className="border-b border-white/10 px-8 py-20">

        <div className="mx-auto max-w-6xl">

          <h1 className="mb-3 text-center text-5xl font-serif">
            Find a Table
          </h1>

          <p className="mb-10 text-center text-gray-400">
            Choose your date, time and preferences
            to find an available table.
          </p>


          {/* Search Form */}

          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">


            {/* Guests */}

            <select
              value={guests}
              onChange={(event) =>
                setGuests(
                  Number(event.target.value)
                )
              }
              className="w-full rounded-lg border border-white/20 bg-zinc-900 p-3 text-white transition focus:outline-none focus:ring-2 focus:ring-white/50 sm:p-4"
            >

              <option value={2}>
                2 Guests
              </option>

              <option value={4}>
                4 Guests
              </option>

              <option value={6}>
                6 Guests
              </option>

              <option value={8}>
                8 Guests
              </option>

            </select>


            {/* Date */}

            <input
              type="date"
              value={reservationDate}
              onChange={(event) =>
                setReservationDate(
                  event.target.value
                )
              }
              className="w-full rounded-lg border border-white/20 bg-zinc-900 p-3 text-white transition focus:outline-none focus:ring-2 focus:ring-white/50 sm:p-4"
            />


            {/* Time */}

            <input
              type="time"
              value={reservationTime}
              onChange={(event) =>
                setReservationTime(
                  event.target.value
                )
              }
              className="w-full rounded-lg border border-white/20 bg-zinc-900 p-3 text-white transition focus:outline-none focus:ring-2 focus:ring-white/50 sm:p-4"
            />


            {/* Table Type */}

            <select
              value={tableType}
              onChange={(event) =>
                setTableType(
                  event.target.value as
                  | "Silver"
                  | "Gold"
                  | "VIP"
                )
              }
              className="w-full rounded-lg border border-white/20 bg-zinc-900 p-3 text-white transition focus:outline-none focus:ring-2 focus:ring-white/50 sm:p-4"
            >

              <option value="Silver">
                Silver
              </option>

              <option value="Gold">
                Gold
              </option>

              <option value="VIP">
                VIP
              </option>

            </select>


            {/* Duration */}

            <select
              value={durationMinutes}
              onChange={(event) =>
                setDurationMinutes(
                  Number(event.target.value)
                )
              }
              className="w-full rounded-lg border border-white/20 bg-zinc-900 p-3 text-white transition focus:outline-none focus:ring-2 focus:ring-white/50 sm:p-4"
            >

              <option value={60}>
                1 Hour
              </option>

              <option value={90}>
                1.5 Hours
              </option>

              <option value={120}>
                2 Hours
              </option>

            </select>


            {/* Search Button */}

            <button
              onClick={handleSearch}
              disabled={loading}
              className="w-full rounded-lg bg-white p-3 font-semibold text-black transition hover:bg-gray-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:p-4"
            >

              {loading
                ? "Searching..."
                : "Find Table"}

            </button>

          </div>

        </div>

      </section>


      {/* ========================================
          AVAILABLE TABLES
      ======================================== */}

      <section className="mx-auto max-w-6xl px-8 py-16">


        <div className="mb-8">

          <h2 className="text-3xl font-serif">
            Available Tables
          </h2>

          {hasSearched && !loading && (
            <p className="mt-2 text-gray-400">
              {tables.length > 0
                ? `${tables.length} table${tables.length > 1
                  ? "s"
                  : ""
                } available`
                : "No tables available for your selected time."}
            </p>
          )}

        </div>


        {/* Loading */}

        {loading && (

          <div className="rounded-xl border border-white/10 p-10 text-center">

            <p className="text-gray-400">
              Searching available tables...
            </p>

          </div>

        )}


        {/* Initial State */}

        {!loading &&
          !hasSearched && (

            <div className="rounded-xl border border-white/10 p-10 text-center">

              <p className="text-gray-400">
                Select your preferences and
                search for available tables.
              </p>

            </div>

          )}


        {/* No Results */}

        {!loading &&
          hasSearched &&
          tables.length === 0 && (

            <div className="rounded-xl border border-white/10 p-10 text-center">

              <h3 className="text-xl font-semibold">
                No tables available
              </h3>

              <p className="mt-2 text-gray-400">
                Try another time, date or table type.
              </p>

            </div>

          )}


        {/* Tables */}

        {!loading &&
          tables.length > 0 && (

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {tables.map((table) => (
                <div
                  key={table.id}
                  className="relative aspect-[4/3] cursor-pointer overflow-hidden rounded-lg group"
                >
                  {/* Background Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage: `url(${table.image})`,
                    }}
                  />

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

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

                    <button className="mt-6 w-full rounded-lg bg-white py-3 font-semibold text-black transition hover:bg-gray-200">
                      Reserve Table
                    </button>
                  </div>
                </div>
              ))}
            </div>

          )}

      </section>

    </main>
  );
}