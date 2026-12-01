import { Link } from "react-router-dom";

const TourCard = ({ tour }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 border">

      {/* IMAGE SECTION */}
      <div className="relative">
        <img
          src={tour.photo}
          alt={tour.title}
          className="w-full h-60 object-cover"
        />

        {/* FEATURED BADGE */}
        {tour.featured && (
          <span className="absolute top-3 left-3 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-semibold">
            ⭐ Featured
          </span>
        )}

        {/* CATEGORY */}
        <span className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
          {tour.category}
        </span>
      </div>

      {/* CONTENT */}
      <div className="p-5">

        {/* TITLE */}
        <h2 className="text-2xl font-bold text-gray-800">
          {tour.title}
        </h2>

        {/* CITY */}
        <p className="text-gray-500 mt-1">
           {tour.city}, {tour.state}
        </p>

        {/* DESCRIPTION */}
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

        {/* PRICE & GROUP */}
        <div className="flex justify-between items-center mt-5 border-t pt-4">

          <div>
            <p className="text-gray-500 text-sm">
              Starting Price
            </p>

            <h2 className="text-2xl font-bold text-green-600">
              ₹{tour.price}
            </h2>
          </div>

          <div>
            <p className="text-gray-500 text-sm">
              Group Size
            </p>

            <h2 className="text-lg font-semibold">
              👨‍👩 {tour.maxGroupSize}
            </h2>
          </div>

        </div>

        {/* RATING */}
        <div className="flex items-center justify-between mt-4">

          <div className="flex items-center gap-1">
            <span className="text-yellow-500 text-xl">
              ⭐
            </span>

            <span className="font-semibold">
              {tour.avgRating || 4.5}
            </span>

            <span className="text-gray-500 text-sm">
              ({tour.totalRatings || 120} Reviews)
            </span>
          </div>

          <div className="text-sm text-gray-500">
             {tour.distance} KM
          </div>

        </div>

        {/* UNIQUE SMART TRAVEL TAG */}
        <div className="mt-4">

          {tour.weather === "Cold" && (
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm mr-2">
               Best for Summer
            </span>
          )}

          {tour.weather === "Beach" && (
            <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm mr-2">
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
  );
};

export default TourCard;