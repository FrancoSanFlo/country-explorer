"use client";

import Link from "next/link";

export default function ErrorBoundary({ error, reset }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        <div>
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
            Oops! Something went wrong
          </h2>
          <p className="text-lg text-gray-600 mb-2">
            We couldn't find the country you're looking for.
          </p>
          <p className="text-sm text-gray-500">
            The country name might be misspelled or doesn't exist in our database.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <button
            type="button"
            onClick={reset}
            className="w-full px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Try Again
          </button>
          
          <Link
            href="/"
            className="w-full px-6 py-3 border-2 border-indigo-600 text-base font-medium rounded-lg text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}
