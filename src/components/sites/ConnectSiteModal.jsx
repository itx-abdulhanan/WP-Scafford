// src/components/sites/ConnectSiteModal.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Globe, Info, KeyRound } from "lucide-react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import Input from "../ui/Input";
import { Alert } from "../ui/Badge";

const STEPS = [
  { number: 1, label: "Site Details" },
  { number: 2, label: "Test Connection" },
  { number: 3, label: "Complete" },
];

const DEFAULT_SAMPLE_SITE = "client-starter.dev";
const DEFAULT_SAMPLE_TOKEN = "scaf_sld87sdf8s9f8dfh8sd7f8h9sd8f";

function extractDomain(rawUrl) {
  const cleaned = rawUrl
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "");
  return cleaned || DEFAULT_SAMPLE_SITE;
}

function Stepper({ currentStep }) {
  return (
    <div
      className="mx-auto flex w-full max-w-[382px] items-start justify-between"
      aria-label={`Step ${currentStep} of 3`}
    >
      {STEPS.map((step, index) => {
        const isActive = step.number <= currentStep;
        const isLineActive = step.number < currentStep;

        return (
          <div
            key={step.number}
            className={`flex items-start ${index < STEPS.length - 1 ? "flex-1" : ""}`}
          >
            <div className="flex w-[86px] shrink-0 flex-col items-center text-center">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold transition-colors ${
                  isActive
                    ? "bg-[#3B6EF5] text-white"
                    : "border-2 border-[#D1D9E5] bg-white text-[#94A3B8]"
                }`}
              >
                {step.number}
              </span>
              <span
                className={`mt-1.5 whitespace-nowrap text-[10px] font-medium ${
                  isActive ? "text-[#3B6EF5]" : "text-[#94A3B8]"
                }`}
              >
                {step.label}
              </span>
            </div>

            {index < STEPS.length - 1 && (
              <div
                className={`mt-[13px] h-[2px] flex-1 transition-colors ${
                  isLineActive ? "bg-[#3B6EF5]" : "bg-[#D1D9E5]"
                }`}
                aria-hidden="true"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function ConnectSiteModal({ isOpen, onClose, onSiteAdded }) {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [siteUrl, setSiteUrl] = useState("");
  const [token, setToken] = useState("");

  const displayDomain = extractDomain(siteUrl);

  const resetAndClose = () => {
    setStep(1);
    setSiteUrl("");
    setToken("");
    onClose?.();
  };

  const handleTestConnection = (e) => {
    e.preventDefault();
    if (!siteUrl.trim()) setSiteUrl(DEFAULT_SAMPLE_SITE);
    if (!token.trim()) setToken(DEFAULT_SAMPLE_TOKEN);
    // Close Step 1 view and open Step 2 (Test Success) view
    setStep(2);
  };

  const handleAddSite = () => {
    const finalDomain = extractDomain(siteUrl);
    onSiteAdded?.({
      domain: finalDomain,
      url: finalDomain.startsWith("http")
        ? finalDomain
        : `https://${finalDomain}`,
    });
    // Close Step 2 view and open Step 3 (Connection Success) view
    setStep(3);
  };

  const handleAddAnother = () => {
    setSiteUrl("");
    setToken("");
    setStep(1);
  };

  const handleGoToDashboard = () => {
    resetAndClose();
    navigate("/dashboard");
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={resetAndClose}
      title="Connect New WordPress Site"
      subtitle="Link your site by entering the URL and bridge plugin token"
      maxWidth="max-w-[560px]"
    >
      {/* Stepper (Figma Group 251: w 381.33px, h 47px) */}
      <Stepper currentStep={step} />

      {/* Info callout shown on Step 1 and Step 2 */}
      {step < 3 && (
        <div className="mt-5 flex items-start gap-2.5 rounded-[8px] border border-[#3B6EF5]/40 bg-[#EFF6FF]/60 px-3.5 py-2.5 text-[11px] leading-[1.45] text-[#2563EB]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#1A2030]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>
            Make sure the WP-Scaffold Bridge Plugin is installed and activated
            on your WordPress site.
          </span>
        </div>
      )}

      {/* Step 1 — Site Details */}
      {step === 1 && (
        <form onSubmit={handleTestConnection} className="mt-4 space-y-4">
          <Input
            id="wp-site-url"
            name="siteUrl"
            type="text"
            label="WordPress Site URL"
            placeholder="https://your-site.com"
            value={siteUrl}
            onChange={(e) => setSiteUrl(e.target.value)}
            icon={<Globe size={16} strokeWidth={1.75} aria-hidden="true" />}
          />

          <Input
            id="bridge-plugin-token"
            name="token"
            type="text"
            label="Bridge Plugin Token"
            placeholder="scaf_xxxxxxxxxxxxxxxxxxxx"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            icon={<KeyRound size={16} strokeWidth={1.75} aria-hidden="true" />}
            labelAction={
              <button
                type="button"
                className="text-[11px] font-medium text-[#3B6EF5] hover:underline"
              >
                Where to find this?
              </button>
            }
          />

          <div className="pt-1">
            <Button type="submit" fullWidth>
              Test Connection
            </Button>
          </div>
        </form>
      )}

      {/* Step 2 — Test Success */}
      {step === 2 && (
        <div className="mt-4 space-y-4">
          <Input
            id="wp-site-url-step2"
            name="siteUrl"
            type="text"
            label="WordPress Site URL"
            placeholder="https://your-site.com"
            value={siteUrl}
            onChange={(e) => setSiteUrl(e.target.value)}
            icon={<Globe size={16} strokeWidth={1.75} aria-hidden="true" />}
          />

          <Input
            id="bridge-plugin-token-step2"
            name="token"
            type="text"
            label="Bridge Plugin Token"
            placeholder="scaf_xxxxxxxxxxxxxxxxxxxx"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            icon={<KeyRound size={16} strokeWidth={1.75} aria-hidden="true" />}
            labelAction={
              <button
                type="button"
                className="text-[11px] font-medium text-[#3B6EF5] hover:underline"
              >
                Where to find this?
              </button>
            }
          />

          <Button type="button" fullWidth onClick={handleTestConnection}>
            Test Connection
          </Button>

          <Alert variant="success">
            Connection successful! Site &ldquo;{displayDomain}&rdquo; is
            reachable.
          </Alert>

          <div className="grid grid-cols-1 gap-3 pt-0.5 sm:grid-cols-2">
            <Button type="button" variant="outline" fullWidth onClick={resetAndClose}>
              Cancel
            </Button>
            <Button type="button" fullWidth onClick={handleAddSite}>
              <span>Add Site</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3 — Connection Success */}
      {step === 3 && (
        <div className="mt-5 space-y-4">
          <Input
            id="wp-site-url-step3"
            name="siteUrl"
            type="text"
            label="WordPress Site URL"
            value={siteUrl}
            readOnly
            icon={<Globe size={16} strokeWidth={1.75} aria-hidden="true" />}
          />

          <Input
            id="bridge-plugin-token-step3"
            name="token"
            type="text"
            label="Bridge Plugin Token"
            value={token}
            readOnly
            icon={<KeyRound size={16} strokeWidth={1.75} aria-hidden="true" />}
            labelAction={
              <button
                type="button"
                className="text-[11px] font-medium text-[#3B6EF5] hover:underline"
              >
                Where to find this?
              </button>
            }
          />

          <Alert variant="success">
            Site added successfully! Site &ldquo;{displayDomain}&rdquo; is ready
            to use.
          </Alert>

          <div className="grid grid-cols-1 gap-3 pt-0.5 sm:grid-cols-2">
            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={handleAddAnother}
            >
              Add Another Site
            </Button>
            <Button type="button" fullWidth onClick={handleGoToDashboard}>
              <span>Go to Dashboard</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
