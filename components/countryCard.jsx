"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

export default function CountryCard({ country }) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/${country.name}`);
  };

  return (
    <div 
      className="group cursor-pointer bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
      aria-label={`View details for ${country.name}`}
    >
      <div className="relative h-40 w-full overflow-hidden bg-gray-100">
        <Image
          src={country.flag}
          alt={`Flag of ${country.name}`}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
        />
      </div>
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-900 text-center group-hover:text-indigo-600 transition-colors duration-200">
          {country.name}
        </h2>
      </div>
    </div>
  );
}
