import React, { useContext, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import avatar from "../assets/images/avatar.jpg";
import { FaPeopleGroup, FaLocationDot } from "react-icons/fa6";
import { FaStar, FaMapPin, FaCity, FaDollarSign } from "react-icons/fa";
import CalculateAvg from "../utils/CalculateAvg";
import Booking from "../components/Booking/Booking";
import { toast } from "react-toastify";
import useFetch from "../hooks/useFetch";
import BASE_URL from "../utils/config";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";

const TourDetails = () => {
  const { user } = useContext(AuthContext);
  const reviewMsgRef = useRef();
  const [tourRating, setTourRating] = useState(null);
  const [nearbyPlaces, setNearbyPlaces] = useState([]); // ✅ AI Places Storage

  const { id } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const { apiData: tour } = useFetch(`${BASE_URL}/tour/${id}`, {
    method: "GET",
  });

  const {
    title = "",
    photo = "",
    desc = "",
    price = "",
    reviews = [],
    city = "",
    distance = "",
    maxGroupSize = "",
    address = "",
  } = tour || {};

  const reviewsArray = Array.isArray(reviews) ? reviews : [];
  const { avgRating } = CalculateAvg(reviewsArray);
  const dateFormat = { day: "numeric", month: "long", year: "numeric" };

  // ✅ Call AI API to get nearest places when city & address arrive
  useEffect(() => {
    const generatePlacesFromAI = async () => {
      try {
        const res = await axios.post(
          "http://localhost:3050/api/ai/generate",
          {
            prompt: `
          Provide only JSON array of 10 nearest tourist places around:
          City: ${city}
          Address: ${address}

          Format strictly like:
          [
            {"place": "Place Name 1"},
            {"place": "Place Name 2"}
          ]
          `,
          },
          { withCredentials: true },
        );

        let textResponse = res.data.response.parts[0].text; // <--- contains backticks

        console.log(textResponse);

        // ✅ Remove ```json ``` wrapper
        textResponse = textResponse.replace(/```json|```/g, "").trim();

        // ✅ Extract JSON safely
        const parsed = JSON.parse(textResponse);
        setNearbyPlaces(parsed);
      } catch (err) {
        console.log("AI Error:", err);
      }
    };

    if (city && address) generatePlacesFromAI();
  }, [city, address]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const reviewText = reviewMsgRef.current.value;

    if (!tourRating || !reviewText) {
      toast.error("Please give rating & write a review.");
      return;
    }

    try {
      if (user) {
        const reviewData = {
          username: user.username,
          reviewText,
          rating: tourRating,
        };

        const response = await fetch(`${BASE_URL}/review/${id}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(reviewData),
        });

        const result = await response.json();
        if (response.ok) {
          toast.success("Review added!");
          window.location.reload();
        } else toast.error(result.message);
      } else toast.error("Please sign in first.");
    } catch (err) {
      toast.error("Server not responding");
    }
  };

  return (
    <section className="px-6 md:px-12 py-8">
      <div className="flex flex-col md:flex-row gap-10">
        {/* LEFT SECTION */}
        <div className="flex-1">
          {/* Tour Image */}
          <div className="w-full h-[280px] md:h-[400px] rounded-xl overflow-hidden shadow-md">
            <img
              src={photo}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Tour Info */}
          <div className="my-8 p-6 md:p-8 border rounded-lg shadow-sm space-y-3">
            <h2 className="text-3xl font-bold text-blue-700">{title}</h2>

            <div className="flex flex-wrap items-center gap-6 text-gray-700">
              <span className="flex items-center gap-2">
                <FaStar className="text-yellow-500" /> {avgRating} (
                {reviewsArray.length})
              </span>
              <span className="flex items-center gap-2">
                <FaMapPin /> {address}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-gray-700">
              <span className="flex items-center gap-2">
                <FaCity /> {city}
              </span>
              <span className="flex items-center gap-2">
                <FaLocationDot /> {distance}
              </span>
              <span className="flex items-center gap-2">
                <FaDollarSign /> ₹{price}/per person
              </span>
              <span className="flex items-center gap-2">
                <FaPeopleGroup /> {maxGroupSize}
              </span>
            </div>

            <h3 className="text-2xl font-semibold mt-4">Description</h3>
            <p className="leading-relaxed text-gray-800">{desc}.</p>
          </div>

          {/* ✅ AI GENERATED NEARBY PLACES */}
          {/* ✅ AI GENERATED NEARBY PLACES */}

          {/* Google Map */}
          <div className="my-8 w-full h-[280px] md:h-[400px] rounded-xl overflow-hidden shadow-md">
            <iframe
              title="Tour Location Map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                address || city,
              )}&output=embed`}
              allowFullScreen
              loading="lazy"
              className="w-full h-full border-none"
            ></iframe>
          </div>

          {/* Reviews */}
          <div className="mt-10">
            <h3 className="text-3xl font-bold mb-4">
              Reviews ({reviewsArray.length})
            </h3>

            <form onSubmit={handleSubmit}>
              <div className="flex gap-2 text-yellow-500 text-xl cursor-pointer mb-4">
                {[1, 2, 3, 4, 5].map((rate) => (
                  <FaStar
                    key={rate}
                    onClick={() => setTourRating(rate)}
                    className={`transition ${
                      tourRating >= rate
                        ? "text-yellow-700"
                        : "hover:text-yellow-600"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-3 border rounded-lg p-2 shadow-sm">
                <input
                  type="text"
                  ref={reviewMsgRef}
                  placeholder="Share your thoughts..."
                  className="flex-1 focus:outline-none text-gray-700"
                />
                <button
                  type="submit"
                  className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-lg"
                >
                  Submit
                </button>
              </div>
            </form>

            {reviewsArray.map((review, index) => (
              <div key={index} className="mt-6 pb-4 border-b">
                <div className="flex items-center gap-4">
                  <img
                    src={avatar}
                    alt="user"
                    className="w-12 h-12 rounded-full border"
                  />
                  <div>
                    <h5 className="font-semibold">{review.username}</h5>
                    <p className="text-sm text-gray-500">
                      {new Date(review.createdAt).toLocaleDateString(
                        "en-US",
                        dateFormat,
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex justify-between">
                  <p>{review.reviewText}</p>
                  <span className="flex items-center gap-1 text-yellow-600">
                    {review.rating} <FaStar />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE BOOKING CARD */}
        <div className="w-full flex flex-col md:w-96">
          <Booking
            title={title}
            price={price}
            avgRating={avgRating}
            reviewsArray={reviewsArray}
          />
          {nearbyPlaces.length > 0 && (
            <div className="my-8 p-6 border rounded-lg shadow-md bg-gray-50">
              <h3 className="text-2xl font-bold mb-4 text-blue-700">
                Nearby Places
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                {nearbyPlaces.map((place, index) => (
                  <li key={index} className="text-lg font-medium text-gray-800">
                    {place.place}
                    {/* <span className="text-sm text-gray-500 ml-2">
                      ({place.distance})
                    </span> */}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TourDetails;
