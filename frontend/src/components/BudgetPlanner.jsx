import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const BudgetPlanner = () => {
  const [budget, setBudget] = useState("");
  const [days, setDays] = useState("");
  const [category, setCategory] = useState("");
  const [weather, setWeather] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState([]);

  // SMART SEARCH
  const handleSearch = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/tours/smart-planner",
        {
          budget,
          days,
          category,
          weather,
        }
      );

      setResult(res.data.data || []);
      setLoading(false);

    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-3xl shadow-xl">

      {/* TITLE */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">
           Trips Travel - Smart Budget Planner
        </h1>

        <p className="text-gray-600 mt-2">
          AI Based Budget & Travel Recommendation System
        </p>
      </div>

      {/* SEARCH SECTION */}
      <div className="grid md:grid-cols-4 gap-4">

        {/* BUDGET */}
        <div>
          <label className="font-semibold text-gray-700">
             Budget
          </label>

          <input
            type="number"
            placeholder="Enter Budget"
            className="w-full border p-3 rounded-xl mt-2 outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setBudget(e.target.value)}
          />
        </div>

        {/* DAYS */}
        <div>
          <label className="font-semibold text-gray-700">
             Days
          </label>

          <input
            type="number"
            placeholder="Trip Days"
            className="w-full border p-3 rounded-xl mt-2 outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setDays(e.target.value)}
          />
        </div>

        {/* CATEGORY */}
        <div>
          <label className="font-semibold text-gray-700">
             Tour Type
          </label>

          <select
            className="w-full border p-3 rounded-xl mt-2 outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Type</option>
            <option value="Hill Station">Hill Station</option>
            <option value="Beach">Beach</option>
            <option value="Adventure">Adventure</option>
            <option value="Historical">Historical</option>
            <option value="Nature">Nature</option>
            <option value="Religious">Religious</option>
          </select>
        </div>

        {/* WEATHER */}
        <div>
          <label className="font-semibold text-gray-700">
             Weather
          </label>

          <select
            className="w-full border p-3 rounded-xl mt-2 outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setWeather(e.target.value)}
          >
            <option value="">Select Weather</option>
            <option value="Cold">Cold</option>
            <option value="Beach">Beach</option>
            <option value="Hot">Hot</option>
            <option value="Moderate">Moderate</option>
          </select>
        </div>

      </div>

      {/* BUTTON */}
      <div className="text-center mt-6">

        <button
          onClick={handleSearch}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl text-lg font-semibold transition duration-300 shadow-lg"
        >
           Find Smart Tours
        </button>

      </div>

      {/* LOADING */}
      {loading && (
        <div className="text-center mt-8">
          <h2 className="text-xl font-semibold text-blue-600">
            Searching Best Tours...
          </h2>
        </div>
      )}

      {/* RESULT SECTION */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">

        {result.map((tour) => (

          <div
            key={tour._id}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
          >

            {/* IMAGE */}
            <div className="relative">

              <img
                src={tour.photo}
                alt={tour.title}
                className="w-full h-56 object-cover"
              />

              {tour.featured && (
                <span className="absolute top-3 left-3 bg-yellow-400 px-3 py-1 rounded-full text-sm font-semibold">
                  ⭐ Featured
                </span>
              )}

              <span className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                {tour.category}
              </span>

            </div>

            {/* CONTENT */}
            <div className="p-5">

              <h2 className="text-2xl font-bold text-gray-800">
                {tour.title}
              </h2>

              <p className="text-gray-500 mt-1">
                 {tour.city}, {tour.state}
              </p>

              <p className="text-gray-600 mt-3 line-clamp-3">
                {tour.desc}
              </p>

              {/* TOUR DETAILS */}
              <div className="grid grid-cols-2 gap-3 mt-5">

                <div className="bg-gray-100 p-3 rounded-xl">
                  <p className="text-sm text-gray-500">
                     Budget
                  </p>

                  <h3 className="font-semibold">
                    {tour.budget}
                  </h3>
                </div>

                <div className="bg-gray-100 p-3 rounded-xl">
                  <p className="text-sm text-gray-500">
                     Best Time
                  </p>

                  <h3 className="font-semibold">
                    {tour.bestTime}
                  </h3>
                </div>

                <div className="bg-gray-100 p-3 rounded-xl">
                  <p className="text-sm text-gray-500">
                     Weather
                  </p>

                  <h3 className="font-semibold">
                    {tour.weather}
                  </h3>
                </div>

                <div className="bg-gray-100 p-3 rounded-xl">
                  <p className="text-sm text-gray-500">
                     Crowd
                  </p>

                  <h3 className="font-semibold">
                    {tour.crowd}
                  </h3>
                </div>

              </div>

              {/* PRICE */}
              <div className="flex justify-between items-center mt-5 border-t pt-4">

                <div>
                  <p className="text-sm text-gray-500">
                    Starting Price
                  </p>

                  <h2 className="text-2xl font-bold text-green-600">
                    ₹{tour.price}
                  </h2>
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Group Size
                  </p>

                  <h2 className="font-semibold">
                     {tour.maxGroupSize}
                  </h2>
                </div>

              </div>

              {/* UNIQUE TAGS */}
              <div className="mt-4 flex flex-wrap gap-2">

                {tour.weather === "Cold" && (
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                     Best Summer Trip
                  </span>
                )}

                {tour.weather === "Beach" && (
                  <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">
                     Beach Vacation
                  </span>
                )}

                {tour.crowd === "Low" && (
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                     Less Crowded
                  </span>
                )}

              </div>

              {/* BUTTONS */}
              <div className="flex gap-3 mt-6">

                <Link
                  to={`/tours/${tour._id}`}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-xl font-semibold transition"
                >
                  Explore Now
                </Link>

                <button className="bg-red-100 hover:bg-red-200 text-red-600 px-4 rounded-xl transition">
                  ❤️
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* NO RESULT */}
      {!loading && result.length === 0 && (
        <div className="text-center mt-10 text-gray-500">
          No tours found. Try another budget or category.
        </div>
      )}

    </div>
  );
};

export default BudgetPlanner;