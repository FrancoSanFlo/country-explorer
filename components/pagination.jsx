"use client";

const PER_PAGE = 20;

export default function Pagination({ currentPage, allCountries, setCurrentPage }) {
  const totalPages = Math.ceil(allCountries.length / PER_PAGE);
  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  const handlePrevious = () => {
    if (hasPrevPage) {
      setCurrentPage((page) => page - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (hasNextPage) {
      setCurrentPage((page) => page + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex items-center justify-center gap-6 mt-8">
      <button
        onClick={handlePrevious}
        disabled={!hasPrevPage}
        className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
          hasPrevPage
            ? "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
        aria-label="Previous page"
      >
        ← Previous
      </button>

      <div className="flex items-center gap-2">
        <span className="text-gray-700 font-medium">
          Page {currentPage} of {totalPages}
        </span>
      </div>

      <button
        onClick={handleNext}
        disabled={!hasNextPage}
        className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
          hasNextPage
            ? "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
        aria-label="Next page"
      >
        Next →
      </button>
    </div>
  );
}
