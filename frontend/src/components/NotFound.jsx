import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import SEOHead from "./SEO/SEOHead";

export default function NotFound() {
  return (
    <>
      <SEOHead
        title="Page Not Found (404) | Creovate Technologies"
        description="The page you are looking for does not exist or has been moved."
        robots="noindex, follow"
      />
      <main className="min-h-[65vh] bg-gray-50 flex flex-col items-center justify-center px-4 py-16 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-4">
          Error 404
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-3">
          Page Not Found
        </h1>
        <p className="text-gray-600 text-sm sm:text-base max-w-md mb-8">
          Sorry, the page you are looking for could not be found or may have been
          moved to a new URL.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-bold shadow-md hover:from-orange-600 hover:to-orange-700 transition-all"
          >
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-gray-200 text-gray-800 text-sm font-bold hover:border-orange-300 hover:text-orange-600 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            View Projects
          </Link>
        </div>
      </main>
    </>
  );
}
