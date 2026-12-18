// src/pages/auth/ForgotPasswordPage.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import { Alert } from "../../components/ui/Badge";
import Input, {
  CheckIcon,
  LockIcon,
  MailIcon,
} from "../../components/ui/Input";
import { forgotPassword } from "../../api/authService";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(email) {
  if (!email.trim()) return "Email address is required.";
  if (!EMAIL_REGEX.test(email.trim())) return "Enter a valid email address.";
  return "";
}

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [apiError, setApiError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (fieldError) setFieldError("");
    if (apiError) setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setApiError("");
    const error = validateEmail(email);
    setFieldError(error);
    if (error) return;

    setIsSubmitting(true);
    try {
      await forgotPassword({ email: email.trim() });
      setIsSent(true);
    } catch (err) {
      setApiError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to send the reset link. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUseDifferentEmail = () => {
    setIsSent(false);
    setEmail("");
    setFieldError("");
    setApiError("");
  };

  return (
    <AuthLayout
      headline="Forgot Your Password? No Worries."
      subtitle="Enter your email and we'll send you a secure link to reset your password. Your account stays protected."
    >
      <div className="w-full max-w-[440px] rounded-[16px] border border-[#D1D9E5] bg-white p-6 shadow-[0_8px_30px_rgba(26,32,48,0.08)] sm:p-8">
        <div className="flex flex-col items-center text-center">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-full ${
              isSent
                ? "bg-green-50 text-green-600"
                : "bg-[#F1F3F9] text-[#1A2030]"
            }`}
          >
            {isSent ? <CheckIcon size={18} /> : <LockIcon size={18} />}
          </span>
          <h2 className="mt-3 text-[18px] font-bold tracking-tight text-[#1A2030]">
            {isSent ? "Check your email" : "Reset your password"}
          </h2>
          <p className="mt-1 max-w-full break-words text-[12px] text-slate-500">
            {isSent ? (
              <>
                We sent a password reset link to{" "}
                <span className="font-medium text-[#1A2030]">
                  {email.trim()}
                </span>
              </>
            ) : (
              "We'll email you a link to reset it"
            )}
          </p>
        </div>

        {isSent ? (
          <div className="mt-6 space-y-3">
            <Alert variant="success">
              If an account exists for this email, the link will arrive shortly.
              Don&apos;t forget to check your spam folder.
            </Alert>
            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={handleUseDifferentEmail}
            >
              Use a different email
            </Button>
          </div>
        ) : (
          <>
            <Alert variant="error" className="mt-5">
              {apiError}
            </Alert>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <Input
                id="email"
                name="email"
                type="email"
                label="Email Address"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={handleEmailChange}
                error={fieldError}
                icon={<MailIcon />}
                disabled={isSubmitting}
              />

              <Button type="submit" fullWidth loading={isSubmitting}>
                {isSubmitting ? "Sending…" : "Send Reset Link"}
              </Button>
            </form>
          </>
        )}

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
