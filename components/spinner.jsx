"use client";

export default function Spinner() {
  return (
    <div className="flex flex-col justify-center items-center gap-4">
      <div className="relative">
        <div className="animate-spin rounded-full h-24 w-24 border-t-4 border-b-4 border-indigo-600"></div>
        <div className="absolute top-0 left-0 animate-spin rounded-full h-24 w-24 border-t-4 border-b-4 border-purple-600 opacity-50" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
      </div>
      <p className="text-gray-600 font-medium animate-pulse">Loading...</p>
    </div>
  );
}
