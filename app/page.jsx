import SelectCountry from "@/components/selectCountry";
import { fetchAllCountriesName } from "./lib/data";

export const metadata = {
  title: "Home",
  description: "Explore and learn about different countries around the world. Select a country to get detailed information.",
};

export default async function Home() {
  const countries = await fetchAllCountriesName();
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full space-y-8 text-center">
        <div>
          <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            <span className="block xl:inline bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              Country Explorer
            </span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-600 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Explore and learn more about different countries around the world.
            Select a country from the dropdown to get started.
          </p>
        </div>
        
        <div className="w-full flex justify-center p-8">
          <SelectCountry countries={countries} />
        </div>
        
        <div className="flex flex-col items-center space-y-4">
          <h2 className="text-lg tracking-tight font-bold text-gray-900 sm:text-xl">
            Or browse all countries
          </h2>
          <a
            href="/countries"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            View All Countries
          </a>
        </div>
      </div>
    </div>
  );
}
