import Image from "next/image";

export default function CountryInfo({ countryData }) {
  if (!countryData || countryData.length === 0) {
    return <p className="text-gray-600">No country data available</p>;
  }

  const country = countryData[0];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-3xl font-bold text-gray-900 mb-4">
          {country.name.common}
        </h3>
        <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden shadow-md">
          <Image
            src={country.flags.svg}
            alt={`Flag of ${country.name.common}`}
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      <div className="space-y-3">
        <InfoItem label="Official Name" value={country.name.official} />
        <InfoItem label="Capital" value={country.capital?.[0] || "N/A"} />
        <InfoItem label="Region" value={country.region} />
        <InfoItem label="Subregion" value={country.subregion || "N/A"} />
        <InfoItem 
          label="Population" 
          value={country.population?.toLocaleString() || "N/A"} 
        />
        <InfoItem 
          label="Area" 
          value={country.area ? `${country.area.toLocaleString()} km²` : "N/A"} 
        />
      </div>

      {country.currencies && (
        <div className="mt-6">
          <h4 className="text-xl font-semibold text-gray-900 mb-3">Currencies</h4>
          <div className="space-y-2">
            {Object.entries(country.currencies).map(([code, { name, symbol }]) => (
              <div key={code} className="bg-indigo-50 p-3 rounded-lg">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Code:</span> {code}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Name:</span> {name}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Symbol:</span> {symbol}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {country.languages && (
        <div className="mt-6">
          <h4 className="text-xl font-semibold text-gray-900 mb-3">Languages</h4>
          <div className="flex flex-wrap gap-2">
            {Object.values(country.languages).map((language, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium"
              >
                {language}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div className="border-b border-gray-200 pb-2">
      <p className="text-sm text-gray-600 font-medium">{label}</p>
      <p className="text-base text-gray-900">{value}</p>
    </div>
  );
}
