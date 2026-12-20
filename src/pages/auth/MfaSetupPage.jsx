// src/pages/auth/MfaSetupPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import Input, { ShieldIcon } from "../../components/ui/Input";

const CODE_LENGTH = 6;
const MANUAL_KEY = "JBSW Y3DP EHPK 3PXP L4XT GCAZ";
const COPY_FEEDBACK_MS = 1800;

function formatCode(digits) {
  return digits.length > 3
    ? `${digits.slice(0, 3)} ${digits.slice(3)}`
    : digits;
}

const QR_PATTERN = [
  "111111101010101111111",
  "100000100101101000001",
  "101110101110001011101",
  "101110100011001011101",
  "101110101101101011101",
  "100000100110101000001",
  "111111101010101111111",
  "000000001100100000000",
  "101101110011011011010",
  "011010001100100101101",
  "110110110111011100110",
  "001001001001100011001",
  "101110110110011110110",
  "000000001011010010011",
  "111111100100110101101",
  "100000101110001011010",
  "101110100011110100111",
  "101110101101001110100",
  "101110100110110011011",
  "100000101001101100101",
  "111111101110010111010",
];

function QrCodeGraphic() {
  return (
    <svg
      width="116"
      height="116"
      viewBox="0 0 21 21"
      shapeRendering="crispEdges"
      role="img"
      aria-label="QR code for authenticator app setup"
      className="block"
    >
      <rect width="21" height="21" fill="#FFFFFF" />
      {QR_PATTERN.map((row, y) =>
        row.split("").map((cell, x) =>
          cell === "1" ? (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="1"
              height="1"
              fill="#0F172A"
            />
          ) : null,
        ),
      )}
    </svg>
  );
}

export default function MfaSetupPage() {
  const navigate = useNavigate();

  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCodeChange = (e) => {
    setCode(e.target.value.replace(/\D/g, "").slice(0, CODE_LENGTH));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(MANUAL_KEY.replace(/\s/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <AuthLayout
      headline="Secure Your Account With Two-Factor Auth"
      subtitle="Add an extra layer of security to protect your connected WordPress sites. Use any TOTP authenticator app like Google Authenticator or Authy."
    >
      <div className="w-full max-w-[440px] rounded-[12px] border border-[#E5EAF2] bg-white px-7 py-7 shadow-[0_4px_24px_rgba(15,23,42,0.06)] sm:px-8 sm:py-8">
        <div className="flex items-center justify-between gap-3">
          <h2 className="min-w-0 text-[19px] font-bold tracking-[-0.02em] text-[#1A2030]">
            Multi-Factor Authentication
          </h2>

          <button
            type="button"
            role="switch"
            aria-checked={mfaEnabled}
            aria-label="Toggle multi-factor authentication"
            onClick={() => setMfaEnabled((prev) => !prev)}
            className={`relative inline-flex h-[22px] w-[40px] shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6EF5]/40 focus-visible:ring-offset-2 ${
              mfaEnabled ? "bg-[#3B6EF5]" : "bg-[#CBD5E1]"
            }`}
          >
            <span
              className={`inline-block h-[16px] w-[16px] rounded-full bg-white shadow transition-transform ${
                mfaEnabled ? "translate-x-[21px]" : "translate-x-[3px]"
              }`}
            />
          </button>
        </div>

        <p className="mt-1 text-[12px] text-[#64748B]">
          Scan the QR code with your authenticator app
        </p>

        <form onSubmit={handleSubmit} className="mt-5">
          {/* Step 1 */}
          <p className="flex items-baseline gap-2.5 text-[11px] text-[#64748B]">
            <span className="shrink-0 font-semibold text-[#3B6EF5]">
              Step 1
            </span>
            <span>Scan this QR code in your authenticator app</span>
          </p>

          <div className="mt-3 flex flex-col items-center">
            <div className="flex h-[140px] w-[140px] items-center justify-center rounded-[10px] border border-[#E5EAF2] bg-white p-3 shadow-[0_1px_4px_rgba(15,23,42,0.04)]">
              <QrCodeGraphic />
            </div>
            <p className="mt-2 text-[10px] text-[#94A3B8]">
              Scan with Google Authenticator or Authy
            </p>
          </div>

          <p className="mt-4 text-[11px] text-[#64748B]">
            Can&apos;t scan? Enter this key manually:
          </p>
          <div className="mt-1.5 flex h-[36px] w-full items-center justify-between gap-2 rounded-[8px] border border-[#D1D9E5] bg-[#F9FAFB] px-3">
            <code className="min-w-0 truncate font-mono text-[11px] font-medium tracking-[0.03em] text-[#1A2030]">
              {MANUAL_KEY}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="shrink-0 text-[11px] font-semibold text-[#3B6EF5] hover:underline focus:outline-none focus-visible:underline"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          {/* Step 2 */}
          <div className="mt-4">
            <p className="flex items-baseline gap-2.5 text-[11px] text-[#64748B]">
              <span className="shrink-0 font-semibold text-[#3B6EF5]">
                Step 2
              </span>
              <span>Enter the 6-digit code from your app to verify</span>
            </p>
            <div className="mt-2">
              <Input
                id="mfa-setup-code"
                name="code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="000 000"
                value={formatCode(code)}
                onChange={handleCodeChange}
                icon={<ShieldIcon />}
                aria-label="Authentication code"
              />
            </div>
          </div>

          <div className="mt-4">
            <Button type="submit" fullWidth>
              Verify &amp; Activate
            </Button>
          </div>

          {/* Backup codes notice */}
          <div className="mt-4 rounded-[8px] border border-[#FCD34D] bg-[#FFFBEB] px-3.5 py-2.5 text-[#92400E]">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold">
              <AlertTriangle
                className="h-3.5 w-3.5 shrink-0 text-[#D97706]"
                strokeWidth={2.2}
                aria-hidden="true"
              />
              Save your backup codes
            </p>
            <p className="mt-1 text-[10px] leading-[1.45] text-[#A16207]">
              After activation, you will receive 10 single-use backup codes.
              Store them safely, they cannot be retrieved later.
            </p>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}
