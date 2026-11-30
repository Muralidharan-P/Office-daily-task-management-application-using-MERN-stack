import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center gap-4 p-6">

      <h1 className="text-7xl font-bold text-accent">
        404
      </h1>

      <h2 className="text-2xl font-semibold">
        Page Not Found
      </h2>

      <p className="text-muted">
        The page you are looking for does not exist.
      </p>

      <Link to="/login" className="btn-primary">
        Back to Login
      </Link>

    </main>
  );
}

export default NotFound;