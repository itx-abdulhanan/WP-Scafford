// src/pages/auth/MfaLoginPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import { Alert } from "../../components/ui/Badge";
import Input, { KeyIcon, ShieldIcon } from "../../components/ui/Input";
import { verifyMfa } from "../../api/authService";

const KPI_STATS = [
  { value: "43%", label: "Of the web runs on WordPress" },
  { value: "95%", label: "Command execution success rate" },
  { value: "<30s", label: "Command execution time" },
];

const TOTP_LENGTH = 6;
const RECOVERY_MAX_LENGTH = 32;

const MODE_COPY = {
  totp: {
    label: "Authentication Code",
    subtitle: "Enter the 6-digit code from your app to verify",
    placeholder: "000 000",
    togglePrompt: "Don't have authenticator?",
    toggleAction: "Enter Recovery Codes",
  },
  recovery: {
    label: "Recovery Code",
    subtitle: "Enter one of your saved recovery codes to verify",
    placeholder: "xxxx-xxxx-xxxx",
    togglePrompt: "Have your authenticator?",
    toggleAction: "Use Authentication Code",
  },
};

const formatTotp = (digits) =>
  digits.length > 3 ? `${digits.slice(0, 3)} ${digits.slice(3)}` : digits;
const sanitizeTotp = (value) => value.replace(/\D/g, "").slice(0, TOTP_LENGTH);
const sanitizeRecovery = (value) =>
  value.replace(/[^a-zA-Z0-9-]/g, "").slice(0, RECOVERY_MAX_LENGTH);

function validate({ code, isRecoveryCode }) {
  if (isRecoveryCode) return code.trim() ? "" : "Recovery code is required.";
  if (!code) return "Authentication code is required.";
  if (code.length !== TOTP_LENGTH) return "Enter the full 6-digit code.";
  return "";
}

export default function MfaLoginPage() {
  const navigate = useNavigate();

  const [isRecoveryCode, setIsRecoveryCode] = useState(false);
  const [code, setCode] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [apiError, setApiError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const copy = isRecoveryCode ? MODE_COPY.recovery : MODE_COPY.totp;

  const handleCodeChange = (e) => {
    setCode(
      isRecoveryCode
        ? sanitizeRecovery(e.target.value)
        : sanitizeTotp(e.target.value),
    );
    if (fieldError) setFieldError("");
    if (apiError) setApiError("");
  };

  const handleToggleMode = () => {
    if (isSubmitting) return;
    setIsRecoveryCode((prev) => !prev);
    setCode("");
    setFieldError("");
    setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setApiError("");
    const error = validate({ code, isRecoveryCode });
    setFieldError(error);
    if (error) return;

    setIsSubmitting(true);
    try {
      await verifyMfa({ code: code.trim(), isRecoveryCode });
      navigate("/dashboard");
    } catch (err) {
      setApiError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to verify the code. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      headline="Intelligent WordPress Automation Platform"
      subtitle="Manage multiple WordPress sites, generate custom plugins with AI, and auto-heal errors, all from one dashboard."
      stats={KPI_STATS}
    >
      <div className="w-full max-w-[440px] rounded-[16px] border border-[#D1D9E5] bg-white p-6 shadow-[0_8px_30px_rgba(26,32,48,0.08)] sm:p-8">
        <h2 className="text-[20px] font-bold tracking-tight text-[#1A2030]">
          Multi-Factor Authentication
        </h2>
        <p className="mt-1 text-[12px] text-slate-500">{copy.subtitle}</p>

        <Alert variant="error" className="mt-5">
          {apiError}
        </Alert>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <Input
            id="mfa-code"
            name="code"
            type="text"
            label={copy.label}
            inputMode={isRecoveryCode ? "text" : "numeric"}
            autoComplete="one-time-code"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder={copy.placeholder}
            value={isRecoveryCode ? code : formatTotp(code)}
            onChange={handleCodeChange}
            error={fieldError}
            icon={isRecoveryCode ? <KeyIcon /> : <ShieldIcon />}
            disabled={isSubmitting}
          />

          <Button type="submit" fullWidth loading={isSubmitting}>
            {isSubmitting ? "Verifying…" : "Sign In"}
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-[#D1D9E5]" />
          <span className="text-[10px] text-slate-400">or</span>
          <span className="h-px flex-1 bg-[#D1D9E5]" />
        </div>

        <p className="text-center text-[12px] text-slate-500">
          {copy.togglePrompt}{" "}
          <button
            type="button"
            onClick={handleToggleMode}
            disabled={isSubmitting}
            className="font-semibold text-[#3B6EF5] hover:underline focus:outline-none focus-visible:underline disabled:cursor-not-allowed disabled:opacity-60"
          >
            {copy.toggleAction}
          </button>
        </p>

        <p className="mt-4 text-center text-[11px]">
          <Link
            to="/login"
            className="text-slate-400 hover:text-slate-600 hover:underline"
          >
            Back to sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
