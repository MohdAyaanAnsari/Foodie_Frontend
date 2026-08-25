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
                ? `${tables.length} table${
                    tables.length > 1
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

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {tables.map((table) => (

                <div
                  key={table.id}
                  className="rounded-2xl border border-white/10 bg-zinc-900 p-6 transition hover:border-yellow-500"
                >

                  <div className="flex items-start justify-between">

                    <h3 className="text-2xl font-semibold">
                      Table #{table.table_number}
                    </h3>

                    <span className="rounded-full bg-green-500/10 px-3 py-1 text-sm text-green-400">
                      Available
                    </span>

                  </div>


                  <div className="mt-5 space-y-2">

                    <p className="text-gray-400">
                      Seats:{" "}
                      <span className="text-white">
                        {table.seats}
                      </span>
                    </p>

                    <p className="text-gray-400">
                      Type:{" "}
                      <span className="text-white">
                        {table.type}
                      </span>
                    </p>

                  </div>


                  {/* IMPORTANT:
                      This button should eventually
                      start the actual reservation flow.
                  */}

                  <button
                    className="mt-6 w-full rounded-lg bg-yellow-500 py-3 font-semibold text-black transition hover:bg-yellow-400"
                  >
                    Select Table
                  </button>

                </div>

              ))}

            </div>

          )}

      </section>

    </main>
  );
}