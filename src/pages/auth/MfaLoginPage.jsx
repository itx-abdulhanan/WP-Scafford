// src/pages/auth/MfaLoginPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import Input, { KeyIcon, ShieldIcon } from "../../components/ui/Input";

const KPI_STATS = [
  { value: "43%", label: "Of the web runs on WordPress" },
  { value: "95%", label: "Command execution success rate" },
  { value: "<30s", label: "Command execution time" },
];

const TOTP_LENGTH = 6;
const RECOVERY_MAX_LENGTH = 32;

const formatTotp = (digits) =>
  digits.length > 3 ? `${digits.slice(0, 3)} ${digits.slice(3)}` : digits;

export default function MfaLoginPage() {
  const navigate = useNavigate();

  const [isRecoveryCode, setIsRecoveryCode] = useState(false);
  const [code, setCode] = useState("");

  const handleCodeChange = (e) => {
    const raw = e.target.value;
    setCode(
      isRecoveryCode
        ? raw.replace(/[^a-zA-Z0-9-]/g, "").slice(0, RECOVERY_MAX_LENGTH)
        : raw.replace(/\D/g, "").slice(0, TOTP_LENGTH),
    );
  };

  const handleToggleMode = () => {
    setIsRecoveryCode((prev) => !prev);
    setCode("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/mfa-setup");
  };

  return (
    <AuthLayout
      headline="Intelligent WordPress Automation Platform"
      subtitle="Manage multiple WordPress sites, generate custom plugins with AI, and auto-heal errors, all from one dashboard."
      stats={KPI_STATS}
    >
      <div className="w-full max-w-[440px] rounded-[12px] border border-[#E5EAF2] bg-white px-7 py-8 shadow-[0_4px_24px_rgba(15,23,42,0.06)] sm:px-9 sm:py-9">
        <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#1A2030]">
          Multi-Factor Authentication
        </h2>
        <p className="mt-1 text-[12px] text-[#64748B]">
          {isRecoveryCode
            ? "Enter one of your saved recovery codes to verify"
            : "Enter the 6-digit code from your app to verify"}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Input
            id="mfa-code"
            name="code"
            type="text"
            label={isRecoveryCode ? "Recovery Code" : "Authentication Code"}
            inputMode={isRecoveryCode ? "text" : "numeric"}
            autoComplete="one-time-code"
            placeholder={isRecoveryCode ? "xxxx-xxxx-xxxx" : "000 000"}
            value={isRecoveryCode ? code : formatTotp(code)}
            onChange={handleCodeChange}
            icon={isRecoveryCode ? <KeyIcon /> : <ShieldIcon />}
          />

          <div className="pt-1">
            <Button type="submit" fullWidth>
              Sign In
            </Button>
          </div>
        </form>

        <div className="my-5 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-[#E5EAF2]" />
          <span className="text-[11px] text-[#94A3B8]">or</span>
          <span className="h-px flex-1 bg-[#E5EAF2]" />
        </div>

        <p className="text-center text-[12px] text-[#64748B]">
          {isRecoveryCode
            ? "Have your authenticator?"
            : "Don't have authenticator?"}{" "}
          <button
            type="button"
            onClick={handleToggleMode}
            className="font-semibold text-[#3B6EF5] hover:underline focus:outline-none focus-visible:underline"
          >
            {isRecoveryCode
              ? "Use Authentication Code"
              : "Enter Recovery Codes"}
          </button>
        </p>
      </div>
    </AuthLayout>
  );
}
