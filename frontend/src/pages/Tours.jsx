import React, { useEffect, useState } from "react";

import FeaturedTourList from "../components/featruredTour/FeaturedTourList";
import BudgetPlanner from "../components/BudgetPlanner";
import SearchTours from "../components/Search/SearchTours";

import useFetch from "../hooks/useFetch";
import BASE_URL from "../utils/config";

import TourCard from "../shared/TourCard";

const Tours = () => {

  // PAGINATION
  const [pageCount, setPageCount] = useState(0);
  const [page, setPage] = useState(0);

  // FILTER STATES
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedWeather, setSelectedWeather] = useState("");

  // FETCH TOURS
  const {
    apiData: tours,
    error,
    loading,
  } = useFetch(
    `${BASE_URL}/tour?page=${page}`
  );

  // FETCH TOUR COUNT
  const {
    apiData: tourCount,
  } = useFetch(`${BASE_URL}/tour/count`);

  // PAGINATION COUNT
  useEffect(() => {

    const pages = Math.ceil(tourCount / 12);

    setPageCount(pages);

    window.scrollTo(0, 0);

  }, [page, tourCount, tours]);

  // FILTER LOGIC
  const filteredTours = tours?.filter((tour) => {

    const categoryMatch =
      selectedCategory === ""
        ? true
        : tour.category === selectedCategory;

    const weatherMatch =
      selectedWeather === ""
        ? true
        : tour.weather === selectedWeather;

    return categoryMatch && weatherMatch;

  });

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO SECTION */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 py-16 px-6 text-center text-white">

        <h1 className="text-5xl font-bold">
          🇮🇳 Explore Incredible India
        </h1>

        <p className="mt-4 text-lg text-gray-200 max-w-3xl mx-auto">
          Discover beautiful Indian destinations with smart
          budget planning, weather suggestions, crowd analysis,
          and AI powered travel recommendations.
        </p>

      </div>

      {/* SEARCH SECTION */}
      <div className="px-6 md:px-12 mt-10">

        <SearchTours />

      </div>

      {/* SMART BUDGET PLANNER */}
      <section className="px-6 md:px-12 mt-10">

        <BudgetPlanner />

      </section>

      {/* FEATURED TOURS */}
      <section className="px-6 md:px-12 mt-14">

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-4xl font-bold text-gray-800">
            ⭐ Featured Destinations
          </h2>

        </div>

        <FeaturedTourList />

      </section>

      {/* FILTER SECTION */}
      <section className="px-6 md:px-12 mt-14">

        <div className="bg-white shadow-lg rounded-2xl p-6">

          <h2 className="text-3xl font-bold text-gray-800 mb-6">
             Filter Your Dream Tour
          </h2>

          <div className="grid md:grid-cols-2 gap-5">

            {/* CATEGORY FILTER */}
            <div>

              <label className="font-semibold text-gray-700">
                 Tour Category
              </label>

              <select
                className="w-full border p-3 rounded-xl mt-2"
                value={selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(e.target.value)
                }
              >
                <option value="">All Categories</option>

                <option value="Hill Station">
                  Hill Station
                </option>

                <option value="Beach">
                  Beach
                </option>

                <option value="Adventure">
                  Adventure
                </option>

                <option value="Historical">
                  Historical
                </option>

                <option value="Nature">
                  Nature
                </option>

                <option value="Religious">
                  Religious
                </option>

              </select>

            </div>

            {/* WEATHER FILTER */}
            <div>

              <label className="font-semibold text-gray-700">
                 Weather Type
              </label>

              <select
                className="w-full border p-3 rounded-xl mt-2"
                value={selectedWeather}
                onChange={(e) =>
                  setSelectedWeather(e.target.value)
                }
              >
                <option value="">All Weather</option>

                <option value="Cold">
                  Cold
                </option>

                <option value="Hot">
                  Hot
                </option>

                <option value="Beach">
                  Beach
                </option>

                <option value="Moderate">
                  Moderate
                </option>

                <option value="Rainy">
                  Rainy
                </option>

              </select>

            </div>

          </div>

        </div>

      </section>

      {/* TOUR LIST */}
      <section className="min-h-screen py-14 px-6 md:px-12">

        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="text-4xl font-bold text-gray-800">
               Popular India Tours
            </h2>

            <p className="text-gray-500 mt-2">
              Explore handpicked travel destinations
              across India.
            </p>

          </div>

          <div className="hidden md:block bg-blue-100 text-blue-700 px-5 py-3 rounded-xl font-semibold">
            {filteredTours?.length || 0} Tours Found
          </div>

        </div>

        {/* LOADING */}
        {loading && (
          <div className="text-center py-20">

            <h2 className="text-2xl font-bold text-blue-600">
              Loading Tours...
            </h2>

          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="text-center py-20">

            <h2 className="text-2xl font-bold text-red-500">
              Something Went Wrong
            </h2>

          </div>
        )}

        {/* TOUR GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

          {filteredTours?.map((tour) => (

            <div
              key={tour._id}
              className="transform hover:-translate-y-2 transition duration-300"
            >
              <TourCard tour={tour} />
            </div>

          ))}

        </div>

        {/* EMPTY STATE */}
        {!loading &&
          filteredTours?.length === 0 && (
            <div className="text-center py-20">

              <h2 className="text-3xl font-bold text-gray-500">
                No Tours Found 😔
              </h2>

              <p className="text-gray-400 mt-3">
                Try changing filters or search terms.
              </p>

            </div>
          )}

        {/* PAGINATION */}
        <div className="flex pagination items-center justify-center mt-14 gap-4 flex-wrap">

          {pageCount > 0 &&
            [...Array(pageCount).keys()].map((number) => (

              <span
                key={number}
                onClick={() => setPage(number)}
                className={`cursor-pointer px-5 py-3 rounded-xl font-semibold transition duration-300
                  
                  ${
                    page === number
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-white text-gray-700 border hover:bg-blue-100"
                  }
                `}
              >
                {number + 1}
              </span>

            ))}

        </div>

      </section>

      {/* UNIQUE AI FEATURE SECTION */}
      <section className="bg-gradient-to-r from-purple-700 to-blue-700 py-20 px-6 md:px-12 text-white">

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl">

            <h2 className="text-3xl font-bold mb-4">
               AI Smart Planner
            </h2>

            <p className="text-gray-200">
              Suggests best Indian destinations based on
              your budget and travel type.
            </p>

          </div>

          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl">

            <h2 className="text-3xl font-bold mb-4">
               Weather Analysis
            </h2>

            <p className="text-gray-200">
              Automatically recommends cold places in
              summer and beaches in winter.
            </p>

          </div>

          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl">

            <h2 className="text-3xl font-bold mb-4">
               Crowd Prediction
            </h2>

            <p className="text-gray-200">
              Detects low crowd destinations for peaceful
              vacations and budget-friendly trips.
            </p>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Tours;