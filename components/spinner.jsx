"use client";

export default function Spinner() {
  return (
    <div className="flex flex-col justify-center items-center gap-6 p-8">
      {/* Animated Globe */}
      <div className="relative w-24 h-24">
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border-4 border-indigo-200"></div>
        
        {/* Spinning gradient ring */}
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-indigo-600 border-r-purple-600 animate-spin"></div>
        
        {/* Inner pulsing circle */}
        <div className="absolute inset-3 rounded-full bg-gradient-to-br from-indigo-400 to-purple-600 animate-pulse"></div>
        
        {/* Globe icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-10 h-10 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>
      
      {/* Loading text with dots */}
      <div className="text-center">
        <p className="text-lg font-semibold text-gray-700 mb-2">
          Loading
          <span className="loading-dots ml-1">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </p>
        <p className="text-sm text-gray-500">Fetching country data</p>
      </div>
    </div>
  );
}
