import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { setupMfa } from "../../api/authService";

const CODE_LENGTH = 6;
const SECRET_GROUP_SIZE = 4;
const COPY_FEEDBACK_MS = 1800;

function formatCode(digits) {
  return digits.length > 3
    ? `${digits.slice(0, 3)} ${digits.slice(3)}`
    : digits;
}

function formatSecret(secret) {
  return (
    (secret || "")
      .replace(/\s/g, "")
      .match(new RegExp(`.{1,${SECRET_GROUP_SIZE}}`, "g"))
      ?.join(" ") ?? ""
  );
}

function getErrorMessage(err, fallback) {
  return err?.response?.data?.message || err?.message || fallback;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

const svgProps = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

function ShieldIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      {...svgProps}
      strokeWidth="1.8"
    >
      <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      {...svgProps}
      strokeWidth="2.2"
    >
      <path d="M12 3l10 18H2L12 3z" />
      <path d="M12 10v4M12 17.5h.01" />
    </svg>
  );
}

function StatusSwitch() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-[#3B6EF5]"
    >
      <span className="absolute right-0.5 h-4 w-4 rounded-full bg-white shadow" />
    </span>
  );
}

function StepLabel({ step, children }) {
  return (
    <p className="flex items-baseline gap-2 text-[10px] text-slate-500">
      <span className="font-semibold text-[#3B6EF5]">{step}</span>
      <span className="min-w-0">{children}</span>
    </p>
  );
}

function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="mt-4 flex items-start gap-2 rounded-[16px] border border-red-200 bg-red-50 px-3 py-2.5 text-[12px] text-red-700"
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
      <span className="min-w-0 break-words">{message}</span>
    </div>
  );
}

function QrSkeleton() {
  return (
    <div
      className="h-[108px] w-[108px] animate-pulse rounded-[12px] bg-slate-200"
      aria-hidden="true"
    />
  );
}

export default function MfaSetupPage() {
  const navigate = useNavigate();

  const [setupData, setSetupData] = useState(null);
  const [isLoadingSetup, setIsLoadingSetup] = useState(true);
  const [setupError, setSetupError] = useState("");

  const [code, setCode] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [apiError, setApiError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [secretCopied, setSecretCopied] = useState(false);
  const [backupCodes, setBackupCodes] = useState(null);
  const [backupCopied, setBackupCopied] = useState(false);

  const loadSetup = useCallback(async (isCancelled = () => false) => {
    setIsLoadingSetup(true);
    setSetupError("");
    try {
      const data = await setupMfa();
      if (!isCancelled()) setSetupData(data);
    } catch (err) {
      if (!isCancelled()) {
        setSetupError(
          getErrorMessage(err, "Unable to load MFA setup. Please try again."),
        );
      }
    } finally {
      if (!isCancelled()) setIsLoadingSetup(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadSetup(() => cancelled);
    return () => {
      cancelled = true;
    };
  }, [loadSetup]);

  const handleCodeChange = (e) => {
    setCode(e.target.value.replace(/\D/g, "").slice(0, CODE_LENGTH));
    if (fieldError) setFieldError("");
    if (apiError) setApiError("");
  };

  const handleCopySecret = async () => {
    if (!setupData?.secret) return;
    const ok = await copyText(setupData.secret.replace(/\s/g, ""));
    if (ok) {
      setSecretCopied(true);
      setTimeout(() => setSecretCopied(false), COPY_FEEDBACK_MS);
    }
  };

  const handleCopyBackup = async () => {
    if (!backupCodes?.length) return;
    const ok = await copyText(backupCodes.join("\n"));
    if (ok) {
      setBackupCopied(true);
      setTimeout(() => setBackupCopied(false), COPY_FEEDBACK_MS);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setApiError("");
    if (!code) {
      setFieldError("Authentication code is required.");
      return;
    }
    if (code.length !== CODE_LENGTH) {
      setFieldError("Enter the full 6-digit code.");
      return;
    }
    setFieldError("");

    setIsSubmitting(true);
    try {
      const result = await setupMfa({ code });
      if (result?.backupCodes?.length) {
        setBackupCodes(result.backupCodes);
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setApiError(
        getErrorMessage(err, "Unable to verify the code. Please try again."),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const cardClass =
    "w-full max-w-[440px] rounded-[16px] border border-[#D1D9E5] bg-white p-6 shadow-[0_8px_30px_rgba(26,32,48,0.08)] sm:p-8";

  return (
    <AuthLayout
      headline="Secure Your Account With Two-Factor Auth"
      subtitle="Add an extra layer of security to protect your connected WordPress sites. Use any TOTP authenticator app like Google Authenticator or Authy."
    >
      <div className={cardClass}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="min-w-0 text-[20px] font-bold tracking-tight text-[#1A2030]">
            Multi-Factor Authentication
          </h2>
          <StatusSwitch />
        </div>

        {backupCodes ? (
          <div className="mt-1">
            <p className="text-[12px] text-slate-500">
              Two-factor authentication is now active.
            </p>

            <div
              role="status"
              className="mt-5 flex items-start gap-2 rounded-[16px] border border-green-200 bg-green-50 px-3 py-2.5 text-[12px] text-green-700"
            >
              <svg
                className="mt-0.5 h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                {...svgProps}
                strokeWidth="2.2"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
              <span className="min-w-0">
                Save these backup codes now. They cannot be retrieved later.
              </span>
            </div>

            <ul className="mt-4 grid grid-cols-2 gap-2">
              {backupCodes.map((backupCode) => (
                <li
                  key={backupCode}
                  className="min-w-0 truncate rounded-[16px] border border-[#D1D9E5] bg-[#F8F9FC] px-3 py-2 text-center font-mono text-[12px] text-[#1A2030]"
                >
                  {backupCode}
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-3">
              <Button
                type="button"
                variant="outline"
                fullWidth
                onClick={handleCopyBackup}
              >
                {backupCopied ? "Copied!" : "Copy Backup Codes"}
              </Button>
              <Button
                type="button"
                fullWidth
                onClick={() => navigate("/dashboard")}
              >
                Continue to Dashboard
              </Button>
            </div>
          </div>
        ) : (
          <>
            <p className="mt-1 text-[12px] text-slate-500">
              Scan the QR code with your authenticator app
            </p>

            <ErrorBanner message={setupError} />
            <ErrorBanner message={apiError} />

            <form onSubmit={handleSubmit} noValidate className="mt-4">
              {/* Step 1 */}
              <StepLabel step="Step 1">
                Scan this QR code in your authenticator app
              </StepLabel>

              <div className="mt-3 flex flex-col items-center">
                <div className="flex h-[132px] w-[132px] items-center justify-center rounded-[16px] border border-[#D1D9E5] bg-[#F8F9FC] p-3">
                  {isLoadingSetup ? (
                    <QrSkeleton />
                  ) : setupData?.qrCodeUrl ? (
                    <img
                      src={setupData.qrCodeUrl}
                      alt="MFA QR code. Scan it with your authenticator app."
                      className="h-[108px] w-[108px] object-contain"
                    />
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => loadSetup()}
                    >
                      Retry
                    </Button>
                  )}
                </div>
                <p className="mt-1.5 text-[9px] text-slate-400">
                  Scan with Google Authenticator or Authy
                </p>
              </div>

              <p className="mt-3 text-[10px] text-slate-500">
                Can&apos;t scan? Enter this key manually:
              </p>
              <div className="mt-1.5 flex h-8 w-full items-center justify-between gap-2 rounded-[16px] border border-[#D1D9E5] bg-[#F8F9FC] px-3">
                <code className="min-w-0 truncate font-mono text-[10px] tracking-wide text-[#1A2030]">
                  {isLoadingSetup
                    ? "••••  ••••  ••••  ••••"
                    : formatSecret(setupData?.secret)}
                </code>
                <button
                  type="button"
                  onClick={handleCopySecret}
                  disabled={isLoadingSetup || !setupData?.secret}
                  className="shrink-0 text-[10px] font-medium text-[#3B6EF5] hover:underline focus:outline-none focus-visible:underline disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {secretCopied ? "Copied" : "Copy"}
                </button>
              </div>

              {/* Step 2 */}
              <div className="mt-4">
                <StepLabel step="Step 2">
                  Enter the 6-digit code from your app to verify
                </StepLabel>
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
                    disabled={isSubmitting || isLoadingSetup || !setupData}
                    error={fieldError}
                    icon={<ShieldIcon />}
                    aria-label="Authentication code"
                  />
                </div>
              </div>

              <div className="mt-4">
                <Button
                  type="submit"
                  fullWidth
                  loading={isSubmitting}
                  disabled={isLoadingSetup || !setupData}
                >
                  {isSubmitting ? "Verifying…" : "Verify & Activate"}
                </Button>
              </div>

              {/* Backup codes notice */}
              <div className="mt-4 rounded-[16px] border border-amber-200 bg-amber-50 px-3 py-2.5 text-amber-800">
                <p className="flex items-center gap-1.5 text-[10px] font-semibold">
                  <AlertIcon />
                  Save your backup codes
                </p>
                <p className="mt-1 text-[9px] leading-snug text-amber-700">
                  After activation, you will receive 10 single-use backup codes.
                  Store them safely, they cannot be retrieved later.
                </p>
              </div>
            </form>
          </>
        )}
      </div>
    </AuthLayout>
  );
}
