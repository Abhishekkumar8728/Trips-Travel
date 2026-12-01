import React from "react";
import { Link } from "react-router-dom";

const ThankYou = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-10 rounded-3xl shadow-xl text-center">

        <h1 className="text-5xl font-bold text-green-600">
          🎉 Thank You
        </h1>

        <p className="text-gray-600 mt-4 text-lg">
          Your booking has been completed successfully.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          Go To Home
        </Link>

      </div>

    </div>
  );
};

export default ThankYou;