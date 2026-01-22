import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 px-4">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <span className="text-8xl font-bold text-primary/30">404</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
          Page Not Found
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Sorry, the page you're looking for doesn't exist. It might have been moved or removed.
        </p>

        <div className="space-y-4">
          <Link
            to="/"
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition font-semibold"
          >
            Return to Home
          </Link>
          <p className="text-muted-foreground">
            Need help? Contact us at{" "}
            <a
              href="mailto:admission@gomilesinternational.com"
              className="text-primary font-semibold hover:underline"
            >
              admission@gomilesinternational.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
