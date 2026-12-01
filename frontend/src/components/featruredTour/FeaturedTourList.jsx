import React from "react";
import useFetch from "../../hooks/useFetch";
import BASE_URL from "../../utils/config";
import TourCard from "../../shared/TourCard";

const FeaturedTourList = () => {
  const { apiData: featuredToursData, error, loading } = useFetch(
    `${BASE_URL}/tour/featured`
  );

  return (
    <section className="py-12">
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">
          🌍 Featured Trips — <span className="text-orange-500">Trips Travel</span>
        </h2>
        <p className="text-gray-500 mt-2">
          Discover top-rated travel experiences curated for you
        </p>
      </div>

      {/* Loading State */}
      {loading && (
        <p className="text-center text-gray-500 text-lg">
          Loading featured trips...
        </p>
      )}

      {/* Error UI */}
      {error && (
        <div className="text-center text-red-500 font-semibold">
           Failed to load trips. Please try again later.
        </div>
      )}

      {/* No Data UI */}
      {!loading && !error && featuredToursData?.length === 0 && (
        <p className="text-center text-gray-500">
          No featured trips available right now.
        </p>
      )}

      {/* Tours Grid */}
      {!loading && !error && featuredToursData?.length > 0 && (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
          {featuredToursData.map((tour) => (
            <div
              key={tour._id}
              className="transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl rounded-xl"
            >
              <TourCard tour={tour} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedTourList;
