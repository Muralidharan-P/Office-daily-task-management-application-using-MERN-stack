
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  ShieldCheck,
  ListChecks,
  AlertCircle,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import getDashboardPath from "../../utils/getDashboardPath";

const Login = () => {
  const navigate = useNavigate();

  const {
    login,
    logout,
    user,
    loading,
    isAuthenticated,
  } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setApiError("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setApiError("");

    if (!validateForm()) return;

    try {
      setIsSubmitting(true);

      const loggedInUser = await login({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      const dashboardPath = getDashboardPath(
        loggedInUser.role
      );

      if (!dashboardPath) {
        logout();
        setApiError("Your account role is not supported");
        return;
      }

      navigate(dashboardPath, { replace: true });

    } catch (error) {
      if (error.response?.status === 401) {
        setApiError("Invalid email or password");
      } else if (error.response?.status === 429) {
        setApiError(
          "Too many login attempts. Please try again later."
        );
      } else if (!error.response) {
        setApiError(
          "Unable to connect to the server. Please try again."
        );
      } else {
        setApiError(
          "Login failed. Please try again."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoaderCircle className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  const existingDashboard = getDashboardPath(user?.role);

  if (isAuthenticated && existingDashboard) {
    return <Navigate to={existingDashboard} replace />;
  }

  return (
    <main className="min-h-screen w-full bg-background flex flex-col px-5 py-6 sm:px-8">

      {/* Brand Header */}
      <header className="flex items-center gap-3">
        <div className="size-11 rounded-control bg-primary flex items-center justify-center">
          <ListChecks className="size-6 text-white" />
        </div>

        <div>
          <h1 className="text-heading font-semibold">
            Task Management
          </h1>
          <p className="text-xs text-muted">
            Office workspace
          </p>
        </div>
      </header>

      {/* Login Card */}
      <section className="flex flex-1 items-center justify-center py-12">

        <div className="app-card w-full max-w-md p-6 sm:p-8">

          <div className="mb-8">
            <h2 className="text-2xl font-semibold tracking-tight text-heading">
              Welcome back
            </h2>

            <p className="mt-2 text-sm text-muted">
              Sign in to manage your daily tasks.
            </p>
          </div>

          {/* API Error */}
          {apiError && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2 rounded-control bg-danger-soft border border-danger/30 p-3 text-sm text-danger"
            >
              <AlertCircle className="size-5 shrink-0" />
              <span>{apiError}</span>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
            noValidate
          >

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-heading"
              >
                Email address
              </label>

              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="username"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "email-error" : undefined
                  }
                  className={`input-field w-full pl-10 ${
                    errors.email ? "border-danger" : ""
                  }`}
                />
              </div>

              {errors.email && (
                <p
                  id="email-error"
                  className="mt-1.5 text-xs text-danger"
                >
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-heading"
              >
                Password
              </label>

              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password
                      ? "password-error"
                      : undefined
                  }
                  className={`input-field w-full pl-10 pr-10 ${
                    errors.password ? "border-danger" : ""
                  }`}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-heading"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>

              {errors.password && (
                <p
                  id="password-error"
                  className="mt-1.5 text-xs text-danger"
                >
                  {errors.password}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight className="size-4" />
                </>
              )}
            </button>

          </form>

          {/* Security Note */}
          <div className="mt-6 flex items-center justify-center gap-2 border-t border-border pt-5">
            <ShieldCheck className="size-4 text-muted" />

            <p className="text-xs text-muted">
              Authorized personnel only
            </p>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="text-center text-xs text-muted">
        © {new Date().getFullYear()} Office Task Management System
      </footer>

    </main>
  );
};

export default Login;
