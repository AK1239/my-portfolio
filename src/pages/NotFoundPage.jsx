import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 text-center">
    <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-3">404</p>
    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Page not found</h1>
    <p className="text-gray-600 mb-8 max-w-md">
      The page you are looking for does not exist or has moved.
    </p>
    <Link to="/" className="px-6 py-3 rounded-lg bg-gray-900 text-white font-medium">
      Back to the portfolio
    </Link>
  </main>
);

export default NotFoundPage;
