import Link from "next/link";

export default function TopBar() {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-indigo-800 via-indigo-700 to-purple-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
          <Link 
            href="/" 
            className="text-xl font-bold hover:text-indigo-200 transition-colors duration-200"
          >
            🌍 Country Explorer
          </Link>
          
          <nav className="flex flex-col md:flex-row gap-3 md:gap-6 md:ml-auto">
            <Link
              href="/"
              className="text-sm font-light hover:text-indigo-200 hover:underline transition-colors duration-200"
            >
              Home
            </Link>
            
            <div className="hidden md:block h-6 w-px bg-indigo-300"></div>
            
            <Link
              href="/countries"
              className="text-sm font-light hover:text-indigo-200 hover:underline transition-colors duration-200"
            >
              All Countries
            </Link>
            
            <div className="hidden md:block h-6 w-px bg-indigo-300"></div>
            
            <Link
              href="https://github.com/FrancoSanFlo/country-explorer"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-light hover:text-indigo-200 hover:underline transition-colors duration-200"
            >
              View on GitHub
            </Link>
            
            <div className="hidden md:block h-6 w-px bg-indigo-300"></div>
            
            <Link
              href="https://buymeacoffee.com/francosanchez"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-light hover:text-indigo-200 hover:underline transition-colors duration-200 flex items-center gap-1"
            >
              <span>Buy me a coffee</span>
              <span>☕</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
