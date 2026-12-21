// src/pages/deployments/DeploymentDetailPage.jsx
import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Play,
  RefreshCw,
  Undo2,
} from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";

const PIPELINE_STEPS = [
  {
    id: "queued",
    title: "Queued",
    description: "Deployment request received",
    time: "10:30:00 AM",
  },
  {
    id: "snapshot",
    title: "Snapshot Created",
    description: "Pre-deployment rollback snapshot saved",
    time: "10:30:02 AM",
  },
  {
    id: "transfer",
    title: "Code Transferred",
    description: "Plugin files transferred via Bridge API",
    time: "10:30:05 AM",
  },
  {
    id: "wp-cli",
    title: "WP-CLI Execution",
    description: "wp plugin install ./real-estate-listings.zip --activate",
    time: "10:30:12 AM",
  },
  {
    id: "post-check",
    title: "Post-Deploy Check",
    description: "Health check passed — site responding 200 OK",
    time: "10:30:30 AM",
  },
  {
    id: "completed",
    title: "Completed",
    description: "Deployment finalized successfully",
    time: "10:30:42 AM",
  },
];

const CLI_LOGS = [
  { time: "10:30:05", text: "$ wp plugin install ./real-estate-listings.zip", tone: "cmd" },
  { time: "10:30:06", text: "Unpacking the package...", tone: "muted" },
  { time: "10:30:08", text: "Installing the plugin...", tone: "muted" },
  { time: "10:30:10", text: "Plugin installed successfully.", tone: "success" },
  { time: "10:30:12", text: "$ wp plugin activate real-estate-listings", tone: "cmd" },
  { time: "10:30:13", text: 'Plugin "real-estate-listings" activated.', tone: "success" },
  { time: "10:30:14", text: "Success: Activated 1 of 1 plugins.", tone: "success" },
  { spacer: true },
  { time: "10:30:20", text: "$ wp post-type list --format=table", tone: "cmd" },
  { time: "10:30:21", text: "| post_type | label      | public |", tone: "muted" },
  { time: "10:30:21", text: "| post      | Posts      | true   |", tone: "muted" },
  { time: "10:30:21", text: "| page      | Pages      | true   |", tone: "muted" },
  { time: "10:30:21", text: "| property  | Properties | true   |", tone: "muted" },
  { spacer: true },
  { time: "10:30:30", text: '$ wp eval "echo site_url();"', tone: "cmd" },
  { time: "10:30:30", text: "https://starter-blog.com", tone: "muted" },
  { time: "10:30:31", text: "Health check: HTTP 200 OK (284ms)", tone: "success" },
  { time: "10:30:42", text: "--- Deployment completed successfully ---", tone: "success" },
];

const LOG_TONE_CLASS = {
  cmd: "text-[#4ADE80]",
  success: "text-[#4ADE80]",
  muted: "text-[#CBD5E1]",
};

const STATUS_BADGE = {
  Success: { pill: "bg-[#EDFCF2] text-[#15803D]", dot: "bg-[#16A34A]" },
  Failed: { pill: "bg-[#FEF2F2] text-[#DC2626]", dot: "bg-[#DC2626]" },
  Pending: { pill: "bg-[#FFFBEB] text-[#D97706]", dot: "bg-[#D97706]" },
  "Rolled Back": { pill: "bg-[#FFFBEB] text-[#D97706]", dot: "bg-[#D97706]" },
};

export default function DeploymentDetailPage() {
  const { deploymentId } = useParams();
  const location = useLocation();
  const passedDeployment = location.state?.deployment;

  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState(passedDeployment?.status || "Success");
  const [restored, setRestored] = useState(false);

  const code = passedDeployment?.code || `#${deploymentId || "D-014"}`;
  const site = passedDeployment?.site || "starter-blog.com";
  const type = passedDeployment?.type || "Plugin Install";
  const deployedAt = passedDeployment?.deployedAt || "Jun 15, 10:30 AM";
  const duration = passedDeployment?.duration || "42 seconds";
  const snapshotId = deploymentId || "D-014";
  const statusStyle = STATUS_BADGE[status] || STATUS_BADGE.Success;

  const summaryCards = [
    {
      id: "type",
      label: "Type",
      value: type,
      iconBg: "bg-[#F3EEFF] text-[#7C3AED]",
      icon: Play,
    },
    {
      id: "site",
      label: "Target Site",
      value: site,
      iconBg: "bg-[#EDFCF2] text-[#16A34A]",
      icon: CheckCircle2,
    },
    {
      id: "deployed",
      label: "Deployed At",
      value: deployedAt,
      iconBg: "bg-[#F1F5F9] text-[#475569]",
      icon: Clock,
    },
    {
      id: "duration",
      label: "Duration",
      value: duration,
      iconBg: "bg-[#EFF6FF] text-[#3B6EF5]",
      icon: RefreshCw,
    },
  ];

  const handleCopyLogs = async () => {
    const raw = CLI_LOGS.filter((l) => !l.spacer)
      .map((l) => `${l.time}  ${l.text}`)
      .join("\n");
    try {
      await navigator.clipboard.writeText(raw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  const handleRollback = () => {
    setStatus("Rolled Back");
    setRestored(true);
  };

  const topbarLeft = (
    <>
      <Link
        to="/deployments"
        className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-medium text-[#3B6EF5] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
        <span>Deployments</span>
      </Link>

      <div className="flex min-w-0 items-center gap-3">
        <div className="min-w-0">
          <h1 className="truncate text-[17px] font-bold leading-tight tracking-[-0.02em] text-[#1A2030]">
            Deployment {code}
          </h1>
          <p className="truncate text-[11px] leading-tight text-[#94A3B8]">
            https://{site}
          </p>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-[6px] px-2.5 py-1 text-[11px] font-medium ${statusStyle.pill}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
            aria-hidden="true"
          />
          {status}
        </span>
      </div>
    </>
  );

  return (
    <DashboardLayout title={`Deployment ${code}`} topbarLeft={topbarLeft}>
      <div className="mx-auto w-full max-w-[1136px] space-y-5">
        {/* 4 Summary Metadata Cards */}
        <section
          aria-label="Deployment summary"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {summaryCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="flex min-h-[78px] items-center gap-3.5 rounded-[12px] border border-[#E5EAF2] bg-white px-5 py-4 shadow-[0_1px_8px_rgba(0,0,0,0.03)]"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] ${card.iconBg}`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] text-[#94A3B8]">{card.label}</p>
                  <p className="truncate text-[13px] font-bold text-[#1A2030]">
                    {card.value}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* Main 2-Column Split: Pipeline (left) + WP-CLI Log (right, Figma Group 683: 670px × 483px) */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_670px]">
          {/* Left: Deployment Pipeline */}
          <div className="flex flex-col rounded-[12px] border border-[#E5EAF2] bg-white p-6 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
            <h2 className="text-[14px] font-bold tracking-[-0.01em] text-[#1A2030]">
              Deployment Pipeline
            </h2>

            <ol className="relative mt-5 flex-1 space-y-6">
              {PIPELINE_STEPS.map((step, index) => (
                <li
                  key={step.id}
                  className="relative flex items-start justify-between gap-3"
                >
                  {/* Vertical connecting line */}
                  {index < PIPELINE_STEPS.length - 1 && (
                    <span
                      className="absolute left-[11px] top-[24px] h-[calc(100%+4px)] w-[1.5px] bg-[#16A34A]/60"
                      aria-hidden="true"
                    />
                  )}

                  <div className="flex min-w-0 items-start gap-3">
                    <span className="relative z-10 flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-full bg-[#EDFCF2] text-[#16A34A]">
                      <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-semibold leading-snug text-[#1A2030]">
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#94A3B8]">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 whitespace-nowrap text-[10px] text-[#94A3B8]">
                    {step.time}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleRollback}
                disabled={status === "Rolled Back"}
                className="inline-flex h-[36px] items-center justify-center gap-2 rounded-[8px] border border-[#FCD34D] bg-[#FFFBEB] px-5 text-[12px] font-semibold text-[#D97706] transition-colors hover:bg-[#FEF3C7] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Undo2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>{status === "Rolled Back" ? "Rolled Back" : "Rollback"}</span>
              </button>
            </div>
          </div>

          {/* Right: WP-CLI Execution Log (Figma Group 683: 670px × 483px, dark terminal) */}
          <div className="flex min-h-[483px] flex-col overflow-hidden rounded-[12px] bg-[#1E2433] shadow-[0_1px_8px_rgba(0,0,0,0.08)]">
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-3.5">
              <h2 className="text-[12px] font-semibold text-white">
                WP-CLI Execution Log
              </h2>
              <button
                type="button"
                onClick={handleCopyLogs}
                className="inline-flex h-[26px] items-center justify-center rounded-[5px] bg-[#333B4E] px-3 text-[10px] font-medium text-white transition-colors hover:bg-[#3F485F]"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            <div className="flex-1 overflow-x-auto px-5 py-4 font-mono text-[11px] leading-[1.75]">
              {CLI_LOGS.map((line, i) =>
                line.spacer ? (
                  <div key={i} className="h-3" aria-hidden="true" />
                ) : (
                  <div key={i} className="flex items-start gap-4 whitespace-pre">
                    <span className="shrink-0 select-none text-[#64748B]">
                      {line.time}
                    </span>
                    <span className={LOG_TONE_CLASS[line.tone] || "text-[#CBD5E1]"}>
                      {line.text}
                    </span>
                  </div>
                ),
              )}
            </div>
          </div>
        </section>

        {/* Bottom Rollback Snapshot Card */}
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-[#E5EAF2] bg-white px-5 py-4 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
          <div className="min-w-0">
            <h2 className="text-[13px] font-bold text-[#1A2030]">
              Rollback Snapshot
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-x-8 gap-y-1 text-[11px] text-[#94A3B8]">
              <span>
                Snapshot Path:{" "}
                <code className="font-mono font-medium text-[#475569]">
                  /backups/snapshots/{snapshotId}_1718441400.tar.gz
                </code>
              </span>
              <span>Size: 24.3 MB</span>
              <span>Created: Jun 15, 10:30:02 AM</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRollback}
            disabled={restored}
            className="inline-flex h-[34px] shrink-0 items-center justify-center rounded-[6px] border border-[#FDE68A] bg-white px-5 text-[12px] font-medium text-[#D97706] transition-colors hover:bg-[#FFFBEB] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {restored ? "Restored" : "Restore"}
          </button>
        </section>
      </div>
    </DashboardLayout>
  );
}
