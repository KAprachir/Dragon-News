"use client";

import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Something went wrong!</h2>
      <p className="text-gray-600 mb-8 max-w-md">
        We encountered an error while trying to load the news. Please try again or check back later.
      </p>
      <button
        onClick={() => reset()}
        className="bg-[#D72050] hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors shadow-md"
      >
        Try again
      </button>
    </div>
  );
}
