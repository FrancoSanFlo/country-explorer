"use client";

import { useTranslations } from 'next-intl';

export default function Pagination({ currentPage, allCountries, setCurrentPage, perPage = 20, locale }) {
  const t = useTranslations('pagination');
  const totalPages = Math.ceil(allCountries.length / perPage);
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

  const handlePageClick = (pageNum) => {
    setCurrentPage(pageNum);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    
    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col items-center gap-6 mt-8">
      {/* Page info */}
      <div className="text-center">
        <p className="text-gray-600">
          {t('page', { current: currentPage, total: totalPages })}
        </p>
      </div>

      {/* Pagination controls */}
      <div className="flex items-center gap-2">
        {/* Previous button */}
        <button
          onClick={handlePrevious}
          disabled={!hasPrevPage}
          className={`p-3 rounded-lg font-medium transition-all duration-200 ${
            hasPrevPage
              ? "bg-white text-amber-600 border-2 border-amber-600 hover:bg-amber-50 shadow-md hover:shadow-lg"
              : "bg-gray-100 text-gray-400 cursor-not-allowed border-2 border-gray-200"
          }`}
          aria-label={t('previous')}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Page numbers */}
        <div className="flex items-center gap-2">
          {getPageNumbers().map((pageNum, index) => (
            pageNum === '...' ? (
              <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-400">
                ...
              </span>
            ) : (
              <button
                key={pageNum}
                onClick={() => handlePageClick(pageNum)}
                className={`min-w-[44px] px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  currentPage === pageNum
                    ? "bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg scale-110"
                    : "bg-white text-gray-700 border-2 border-gray-200 hover:border-amber-300 hover:bg-amber-50 shadow-sm hover:shadow-md"
                }`}
                aria-label={t('goToPage', { page: pageNum })}
                aria-current={currentPage === pageNum ? "page" : undefined}
              >
                {pageNum}
              </button>
            )
          ))}
        </div>

        {/* Next button */}
        <button
          onClick={handleNext}
          disabled={!hasNextPage}
          className={`p-3 rounded-lg font-medium transition-all duration-200 ${
            hasNextPage
              ? "bg-white text-amber-600 border-2 border-amber-600 hover:bg-amber-50 shadow-md hover:shadow-lg"
              : "bg-gray-100 text-gray-400 cursor-not-allowed border-2 border-gray-200"
          }`}
          aria-label={t('next')}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
