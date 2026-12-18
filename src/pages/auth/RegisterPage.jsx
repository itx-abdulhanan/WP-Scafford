// src/pages/auth/ResetPasswordPage.jsx
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import { Alert } from "../../components/ui/Badge";
import { PasswordInput } from "../../components/ui/Input";
import { resetPassword } from "../../api/authService";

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

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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

  return (
    <AuthLayout
      headline="Set a New Password"
      subtitle="Choose a strong password to keep your WordPress sites secure."
    >
      <div className="w-full max-w-[440px] rounded-[16px] border border-[#D1D9E5] bg-white p-6 shadow-[0_8px_30px_rgba(26,32,48,0.08)] sm:p-8">
        <Alert variant="success">Email verified. Set your new password.</Alert>

        <h2 className="mt-5 text-[20px] font-bold tracking-tight text-[#1A2030]">
          Create new password
        </h2>
        <p className="mt-1 text-[12px] text-slate-500">
          Must be at least 8 characters
        </p>

        <Alert variant="error" className="mt-5">
          {apiError}
        </Alert>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <PasswordInput
            id="password"
            name="password"
            label="Password"
            autoComplete="new-password"
            value={password}
            onChange={handlePasswordChange}
            error={fieldErrors.password}
            disabled={isSubmitting}
          />
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            label="Confirm Password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={handleConfirmChange}
            error={fieldErrors.confirmPassword}
            disabled={isSubmitting}
          />

          <Button type="submit" fullWidth loading={isSubmitting}>
            {isSubmitting ? "Resetting…" : "Reset Password"}
          </Button>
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
    </AuthLayout>
  );
}
