import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../api/authService";

const BRAND_NAME = "WP-Scaffold AI";

const KPI_STATS = [
  { value: "43%", label: "Of the web runs on WordPress" },
  { value: "95%", label: "Command execution success rate" },
  { value: "<30s", label: "Command execution time" },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ email, password }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }
  return errors;
}

function LogoMark() {
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3B6EF5]">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 7l3 10 3-8 3 8 3-10" />
        <path d="M2 7h20" />
      </svg>
    </span>
  );
}

function MailIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="11" width="16" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 018 0v3" />
    </svg>
  );
}

function EyeIcon({ open }) {
  return open ? (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.4 10.4 0 0112 5c6.5 0 10 7 10 7a17 17 0 01-3.2 4.1" />
      <path d="M6.6 6.6A17 17 0 002 12s3.5 7 10 7a10 10 0 004.4-1" />
      <path d="M9.9 9.9a3 3 0 004.2 4.2" />
    </svg>
  );
}

function Spinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
        className="opacity-25"
      />
      <path
        d="M4 12a8 8 0 018-8"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        className="opacity-90"
      />
    </svg>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const clearFieldError = (name) => {
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    clearFieldError("email");
    if (apiError) setApiError("");
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    clearFieldError("password");
    if (apiError) setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setApiError("");
    const errors = validate({ email, password });
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);
    try {
      await login({ email: email.trim(), password });
      navigate("/dashboard");
    } catch (err) {
      setApiError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to sign in. Please check your credentials and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputWrapperBase =
    "flex h-10 w-full items-center gap-2 rounded-[16px] border bg-[#F8F9FC] px-3 transition focus-within:border-[#3B6EF5] focus-within:ring-2 focus-within:ring-[#3B6EF5]/20";

  return (
    <div className="grid min-h-screen w-full grid-cols-1 overflow-x-hidden bg-[#F5F6FA] lg:grid-cols-[520px_1fr]">
      {/* Left brand panel */}
      <aside className="flex min-w-0 flex-col justify-between bg-[#1A2030] px-6 py-8 text-white sm:px-10 lg:min-h-screen lg:px-16 lg:py-16">
        <div className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-[15px] font-semibold tracking-tight">
            {BRAND_NAME}
          </span>
        </div>

        <div className="my-10 lg:my-0">
          <h1 className="max-w-[360px] text-[28px] font-bold leading-tight tracking-tight sm:text-[32px]">
            Intelligent WordPress Automation Platform
          </h1>
          <p className="mt-4 max-w-[360px] text-[13px] leading-relaxed text-slate-400">
            Manage multiple WordPress sites, generate custom plugins with AI,
            and auto-heal errors, all from one dashboard.
          </p>

          <dl className="mt-8 grid max-w-[400px] grid-cols-3 gap-4">
            {KPI_STATS.map((stat) => (
              <div key={stat.value} className="min-w-0">
                <dt className="text-[22px] font-bold leading-none text-[#3B6EF5]">
                  {stat.value}
                </dt>
                <dd className="mt-1.5 text-[10px] leading-snug text-slate-400">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="hidden text-[11px] text-slate-400 lg:block">
          © 2026 WP-Scaffold AI. All rights reserved.
        </p>
      </aside>

      {/* Right form panel */}
      <main className="flex min-w-0 items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="w-full max-w-[440px] rounded-[16px] border border-[#D1D9E5] bg-white p-6 shadow-[0_8px_30px_rgba(26,32,48,0.08)] sm:p-8">
          <h2 className="text-[20px] font-bold tracking-tight text-[#1A2030]">
            Welcome back
          </h2>
          <p className="mt-1 text-[12px] text-slate-500">
            Sign in to your WP-Scaffold AI account
          </p>

          {apiError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2 rounded-[16px] border border-red-200 bg-red-50 px-3 py-2.5 text-[12px] text-red-700"
            >
              <svg
                className="mt-0.5 h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
              <span className="min-w-0 break-words">{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-[12px] font-medium text-[#1A2030]"
              >
                Email Address
              </label>
              <div
                className={`${inputWrapperBase} ${fieldErrors.email ? "border-red-400" : "border-[#D1D9E5]"}`}
              >
                <span className="text-slate-400">
                  <MailIcon />
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={handleEmailChange}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={
                    fieldErrors.email ? "email-error" : undefined
                  }
                  className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-[#1A2030] outline-none placeholder:text-slate-400 disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>
              {fieldErrors.email && (
                <p id="email-error" className="mt-1.5 text-[11px] text-red-600">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="password"
                  className="block text-[12px] font-medium text-[#1A2030]"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[11px] font-medium text-[#3B6EF5] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div
                className={`${inputWrapperBase} ${fieldErrors.password ? "border-red-400" : "border-[#D1D9E5]"}`}
              >
                <span className="text-slate-400">
                  <LockIcon />
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={handlePasswordChange}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={
                    fieldErrors.password ? "password-error" : undefined
                  }
                  className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-[#1A2030] outline-none placeholder:text-slate-400 disabled:cursor-not-allowed disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="text-slate-400 transition hover:text-slate-600 focus:outline-none focus-visible:text-[#3B6EF5]"
                >
                  <EyeIcon open={showPassword} />
                </button>
              </div>
              {fieldErrors.password && (
                <p
                  id="password-error"
                  className="mt-1.5 text-[11px] text-red-600"
                >
                  {fieldErrors.password}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-[16px] bg-[#3B6EF5] text-[13px] font-semibold text-white transition hover:bg-[#2F5FE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6EF5]/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting && <Spinner />}
              {isSubmitting ? "Signing in…" : "Sign In"}
            </button>
          </form>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-[#D1D9E5]" />
            <span className="text-[10px] text-slate-400">or</span>
            <span className="h-px flex-1 bg-[#D1D9E5]" />
          </div>

          <p className="text-center text-[12px] text-slate-500">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#3B6EF5] hover:underline"
            >
              Create one
            </Link>
          </p>
        </div>
      </main>

      {/* Mobile copyright */}
      <p className="bg-[#1A2030] px-6 py-4 text-center text-[11px] text-slate-400 lg:hidden">
        © 2026 WP-Scaffold AI. All rights reserved.
      </p>
    </div>
  );
}
