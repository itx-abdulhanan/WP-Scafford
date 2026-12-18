import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { resetPassword } from "../../api/authService";

const BRAND_NAME = "WP-Scaffold AI";
const MIN_PASSWORD_LENGTH = 8;

function validate({ password, confirmPassword }) {
  const errors = {};
  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (!confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (password && confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match.";
  }
  return errors;
}

const svgProps = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

function LogoMark() {
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3B6EF5]">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        {...svgProps}
        stroke="#fff"
        strokeWidth="2"
      >
        <path d="M3 7l3 10 3-8 3 8 3-10" />
        <path d="M2 7h20" />
      </svg>
    </span>
  );
}

function LockIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      {...svgProps}
      strokeWidth="1.8"
    >
      <rect x="4" y="11" width="16" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 018 0v3" />
    </svg>
  );
}

function EyeIcon({ open }) {
  return open ? (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      {...svgProps}
      strokeWidth="1.8"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      {...svgProps}
      strokeWidth="1.8"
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

const WRAPPER_BASE =
  "flex h-10 w-full items-center gap-2 rounded-[16px] border bg-[#F8F9FC] px-3 transition focus-within:border-[#3B6EF5] focus-within:ring-2 focus-within:ring-[#3B6EF5]/20";

const INPUT_BASE =
  "h-full min-w-0 flex-1 bg-transparent text-[13px] text-[#1A2030] outline-none placeholder:text-slate-400 disabled:cursor-not-allowed disabled:opacity-60";

export default function ResetPasswordScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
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

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    clearFieldError("password");
    if (apiError) setApiError("");
  };

  const handleConfirmChange = (e) => {
    setConfirmPassword(e.target.value);
    clearFieldError("confirmPassword");
    if (apiError) setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setApiError("");
    const errors = validate({ password, confirmPassword });
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    if (!token) {
      setApiError(
        "This reset link is invalid or has expired. Please request a new one.",
      );
      return;
    }

    setIsSubmitting(true);
    try {
      await resetPassword({ token, password });
      navigate("/login", { replace: true, state: { passwordReset: true } });
    } catch (err) {
      setApiError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to reset your password. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const borderFor = (name) =>
    fieldErrors[name] ? "border-red-400" : "border-[#D1D9E5]";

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
            Set a New Password
          </h1>
          <p className="mt-4 max-w-[300px] text-[13px] leading-relaxed text-slate-400">
            Choose a strong password to keep your WordPress sites secure.
          </p>
        </div>

        <p className="hidden text-[11px] text-slate-400 lg:block">
          © 2026 WP-Scaffold AI. All rights reserved.
        </p>
      </aside>

      {/* Right form panel */}
      <main className="flex min-w-0 items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="w-full max-w-[440px] rounded-[16px] border border-[#D1D9E5] bg-white p-6 shadow-[0_8px_30px_rgba(26,32,48,0.08)] sm:p-8">
          <div
            role="status"
            className="flex items-center gap-2 rounded-[16px] border border-green-200 bg-green-50 px-3 py-2 text-[11px] text-green-700"
          >
            <svg
              className="h-3.5 w-3.5 shrink-0"
              viewBox="0 0 24 24"
              {...svgProps}
              strokeWidth="2.5"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
            <span className="min-w-0">
              Email verified. Set your new password.
            </span>
          </div>

          <h2 className="mt-5 text-[20px] font-bold tracking-tight text-[#1A2030]">
            Create new password
          </h2>
          <p className="mt-1 text-[12px] text-slate-500">
            Must be at least 8 characters
          </p>

          {apiError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2 rounded-[16px] border border-red-200 bg-red-50 px-3 py-2.5 text-[12px] text-red-700"
            >
              <svg
                className="mt-0.5 h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                {...svgProps}
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
              <span className="min-w-0 break-words">{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-[12px] font-medium text-[#1A2030]"
              >
                Password
              </label>
              <div className={`${WRAPPER_BASE} ${borderFor("password")}`}>
                <span className="text-slate-400">
                  <LockIcon />
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={handlePasswordChange}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={
                    fieldErrors.password ? "password-error" : undefined
                  }
                  className={INPUT_BASE}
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

            {/* Confirm password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-1.5 block text-[12px] font-medium text-[#1A2030]"
              >
                Confirm Password
              </label>
              <div
                className={`${WRAPPER_BASE} ${borderFor("confirmPassword")}`}
              >
                <span className="text-slate-400">
                  <LockIcon />
                </span>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={handleConfirmChange}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(fieldErrors.confirmPassword)}
                  aria-describedby={
                    fieldErrors.confirmPassword
                      ? "confirmPassword-error"
                      : undefined
                  }
                  className={INPUT_BASE}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label={
                    showConfirm
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  aria-pressed={showConfirm}
                  className="text-slate-400 transition hover:text-slate-600 focus:outline-none focus-visible:text-[#3B6EF5]"
                >
                  <EyeIcon open={showConfirm} />
                </button>
              </div>
              {fieldErrors.confirmPassword && (
                <p
                  id="confirmPassword-error"
                  className="mt-1.5 text-[11px] text-red-600"
                >
                  {fieldErrors.confirmPassword}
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
              {isSubmitting ? "Resetting…" : "Reset Password"}
            </button>
          </form>

          <p className="mt-5 text-center text-[11px]">
            <Link
              to="/login"
              className="font-medium text-[#3B6EF5] hover:underline"
            >
              ← Back to Sign In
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
