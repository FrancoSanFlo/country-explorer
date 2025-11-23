import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white py-8 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">🌍 Country Explorer</h3>
            <p className="text-sm text-indigo-200">
              Explore countries around the world
            </p>
            <p className="text-xs text-indigo-300 mt-2">
              Data provided by{" "}
              <a
                href="https://restcountries.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white transition-colors"
              >
                REST Countries API
              </a>
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2">
            <p className="text-sm">
              &copy; {currentYear} Country Explorer
            </p>
            <p className="text-sm">
              Made with ❤️ by{" "}
              <Link
                href="https://github.com/FrancoSanFlo"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold hover:text-indigo-200 underline transition-colors"
              >
                Franco Sánchez
              </Link>
            </p>
            <div className="flex gap-4 mt-2">
              <Link
                href="https://github.com/FrancoSanFlo/country-explorer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:text-indigo-200 transition-colors"
                aria-label="GitHub Repository"
              >
                GitHub
              </Link>
              <span className="text-indigo-400">•</span>
              <Link
                href="https://buymeacoffee.com/francosanchez"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:text-indigo-200 transition-colors"
                aria-label="Buy me a coffee"
              >
                Support ☕
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
