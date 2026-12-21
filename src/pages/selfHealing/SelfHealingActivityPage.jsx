// src/pages/selfHealing/SelfHealingActivityPage.jsx
import { useMemo, useState } from "react";
import { Check, HeartPulse, ShieldAlert, Undo2 } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";

const KPI_CARDS = [
  {
    id: "total-cycles",
    value: "48",
    label: "Total Healing Cycles",
    icon: HeartPulse,
    iconBg: "bg-[#EFF6FF] text-[#3B6EF5]",
    highlighted: false,
  },
  {
    id: "auto-resolved",
    value: "41",
    label: "Auto-Resolved",
    icon: Check,
    iconBg: "bg-[#EDFCF2] text-[#16A34A]",
    highlighted: true,
  },
  {
    id: "required-rollback",
    value: "5",
    label: "Required Rollback",
    icon: Undo2,
    iconBg: "bg-[#FFFBEB] text-[#D97706]",
    highlighted: false,
  },
  {
    id: "manual-intervention",
    value: "2",
    label: "Manual Intervention",
    icon: ShieldAlert,
    iconBg: "bg-[#FEF2F2] text-[#DC2626]",
    highlighted: false,
  },
];

const ACTIVE_PIPELINE = [
  {
    id: "step-1",
    title: "Detection",
    time: "10:25:00",
    description: "Fatal error detected",
    state: "done",
  },
  {
    id: "step-2",
    title: "Diagnosis",
    time: "10:25:05",
    description: "AI analyzed error context",
    state: "done",
  },
  {
    id: "step-3",
    title: "Fix Generated",
    time: "10:25:18",
    description: "Generated patched functions.php",
    state: "done",
  },
  {
    id: "step-4",
    title: "Validation",
    time: "10:25:22",
    description: "Sandbox validation passed",
    state: "done",
  },
  {
    id: "step-5",
    title: "Deployment",
    time: "10:25:30",
    description: "Deploying fix via Bridge Plugin",
    state: "active",
  },
  {
    id: "step-6",
    title: "Re-Check",
    time: "—",
    description: "Awaiting post-deploy health check",
    state: "pending",
  },
];

const INITIAL_HISTORY = [
  {
    id: "heal-1",
    site: "wp-blog.org",
    errorType: "Fatal Error",
    diagnosis: "Missing function def",
    actionTaken: "Auto-patched",
    result: "Resolved",
    snapshot: "Available",
    canRestore: true,
    time: "1 hr ago",
  },
  {
    id: "heal-2",
    site: "shop.client.com",
    errorType: "Memory Limit",
    diagnosis: "Plugin conflict",
    actionTaken: "Disabled plugin",
    result: "Resolved",
    snapshot: "Available",
    canRestore: true,
    time: "4 hrs ago",
  },
  {
    id: "heal-3",
    site: "client-starter.dev",
    errorType: "WSOD",
    diagnosis: "Theme corruption",
    actionTaken: "Rolled back",
    result: "Rolled Back",
    snapshot: "Restored",
    canRestore: false,
    time: "1 day ago",
  },
  {
    id: "heal-4",
    site: "news-portal.net",
    errorType: "DB Error",
    diagnosis: "Corrupted table",
    actionTaken: "Table repair",
    result: "Resolved",
    snapshot: "Expired",
    canRestore: false,
    time: "2 days ago",
  },
  {
    id: "heal-5",
    site: "starter-blog.com",
    errorType: "PHP Warning",
    diagnosis: "Deprecated API call",
    actionTaken: "Code updated",
    result: "Resolved",
    snapshot: "Expired",
    canRestore: false,
    time: "3 days ago",
  },
  {
    id: "heal-6",
    site: "portfolio.dev",
    errorType: "Fatal Error",
    diagnosis: "Syntax error",
    actionTaken: "Rolled back",
    result: "Rolled Back",
    snapshot: "Restored",
    canRestore: false,
    time: "5 days ago",
  },
];

const RESULT_BADGE = {
  Resolved: "bg-[#EDFCF2] text-[#15803D]",
  "Rolled Back": "bg-[#FFFBEB] text-[#D97706]",
};

const SNAPSHOT_TEXT = {
  Available: "text-[#16A34A]",
  Restored: "text-[#D97706]",
  Expired: "text-[#94A3B8]",
};

export default function SelfHealingActivityPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cycleAborted, setCycleAborted] = useState(false);
  const [history, setHistory] = useState(INITIAL_HISTORY);

  const filteredHistory = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return history;
    return history.filter(
      (row) =>
        row.site.toLowerCase().includes(query) ||
        row.errorType.toLowerCase().includes(query) ||
        row.diagnosis.toLowerCase().includes(query) ||
        row.actionTaken.toLowerCase().includes(query),
    );
  }, [history, searchQuery]);

  const handleRestoreSnapshot = (id) => {
    setHistory((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              result: "Rolled Back",
              snapshot: "Restored",
              canRestore: false,
            }
          : row,
      ),
    );
  };

  return (
    <DashboardLayout
      title="Self-Healing Activity"
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <div className="mx-auto w-full max-w-[1136px] space-y-5">
        {/* 4 KPI Cards (Figma Group 875: 269px × 71px, Auto-Resolved border 1.5px #29B578) */}
        <section
          aria-label="Self-healing summary metrics"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {KPI_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className={[
                  "flex min-h-[71px] items-center gap-3.5 rounded-[12px] bg-white px-5 py-3.5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]",
                  card.highlighted
                    ? "border-[1.5px] border-[#29B578]"
                    : "border border-[#E5EAF2]",
                ].join(" ")}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] ${card.iconBg}`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[19px] font-bold leading-none tracking-[-0.02em] text-[#1A2030]">
                    {card.value}
                  </p>
                  <p className="mt-1 truncate text-[11px] text-[#94A3B8]">
                    {card.label}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* Active Healing Cycle Card (Figma Group 928: 1136px × 184px) */}
        <section className="rounded-[12px] border border-[#E5EAF2] bg-white px-6 py-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-[14px] font-bold tracking-[-0.01em] text-[#1A2030]">
                  Active Healing Cycle — client-starter.dev
                </h2>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-[5px] px-2.5 py-0.5 text-[10px] font-semibold ${
                    cycleAborted
                      ? "bg-[#FEF2F2] text-[#DC2626]"
                      : "bg-[#FFFBEB] text-[#D97706]"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      cycleAborted ? "bg-[#DC2626]" : "bg-[#D97706]"
                    }`}
                    aria-hidden="true"
                  />
                  {cycleAborted ? "Aborted & Rolled Back" : "In Progress"}
                </span>
              </div>

              <p className="mt-1.5 text-[11.5px] text-[#64748B]">
                Error: Call to undefined function get_header() in
                functions.php:42
              </p>
              <p className="mt-0.5 text-[10.5px] text-[#94A3B8]">
                Detected: 5 min ago · Severity: Critical
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCycleAborted(true)}
              disabled={cycleAborted}
              className="inline-flex h-[32px] shrink-0 items-center justify-center rounded-[6px] border border-[#FCA5A5] bg-white px-3.5 text-[11px] font-semibold text-[#DC2626] transition-colors hover:bg-[#FEF2F2] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {cycleAborted ? "Rolled Back" : "Abort & Rollback"}
            </button>
          </div>

          {/* 6-Step Horizontal Pipeline */}
          <div className="mt-5 overflow-x-auto pb-1">
            <ol className="grid min-w-[780px] grid-cols-6 gap-2">
              {ACTIVE_PIPELINE.map((step, index) => {
                const isDone = step.state === "done";
                const isActive = step.state === "active" && !cycleAborted;

                return (
                  <li key={step.id} className="relative flex flex-col pr-2">
                    <div className="relative flex items-center">
                      {/* Node circle */}
                      {isDone ? (
                        <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EDFCF2] text-[#29B578]">
                          <Check className="h-3 w-3" strokeWidth={2.5} />
                        </span>
                      ) : isActive ? (
                        <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#3B6EF5] bg-[#EFF6FF]">
                          <span className="h-2 w-2 rounded-full bg-[#3B6EF5]" />
                        </span>
                      ) : (
                        <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F1F5F9]">
                          <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                        </span>
                      )}

                      {/* Connector line to next step */}
                      {index < ACTIVE_PIPELINE.length - 1 && (
                        <span
                          className={`ml-1.5 h-[2px] flex-1 ${
                            isDone ? "bg-[#29B578]" : "bg-[#E5EAF2]"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <p
                      className={`mt-2 text-[11px] font-semibold ${
                        step.state === "pending" || (cycleAborted && step.state === "active")
                          ? "text-[#94A3B8]"
                          : "text-[#1A2030]"
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#94A3B8]">
                      {step.time}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-[#94A3B8]">
                      {step.description}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Healing History Table */}
        <section className="space-y-3">
          <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#1A2030]">
            Healing History
          </h2>

          <div className="overflow-hidden rounded-[12px] border border-[#E5EAF2] bg-white shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E5EAF2] bg-[#F8F9FC]">
                    <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                      Site
                    </th>
                    <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                      Error Type
                    </th>
                    <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                      Diagnosis
                    </th>
                    <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                      Action Taken
                    </th>
                    <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                      Result
                    </th>
                    <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                      Snapshot
                    </th>
                    <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {filteredHistory.length > 0 ? (
                    filteredHistory.map((row) => (
                      <tr key={row.id} className="hover:bg-[#F8FAFC]">
                        <td className="whitespace-nowrap px-5 py-3.5">
                          <div className="flex items-center gap-2">
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#16A34A]"
                              aria-hidden="true"
                            />
                            <span className="text-[12px] font-semibold text-[#1A2030]">
                              {row.site}
                            </span>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 text-[12px] text-[#64748B]">
                          {row.errorType}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 text-[12px] text-[#64748B]">
                          {row.diagnosis}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 text-[12px] font-medium text-[#1A2030]">
                          {row.actionTaken}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5">
                          <span
                            className={`inline-flex items-center rounded-[5px] px-2.5 py-1 text-[10px] font-semibold ${
                              RESULT_BADGE[row.result] ||
                              "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {row.result}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`text-[11px] font-medium ${
                                SNAPSHOT_TEXT[row.snapshot] || "text-[#94A3B8]"
                              }`}
                            >
                              {row.snapshot}
                            </span>
                            {row.canRestore && (
                              <button
                                type="button"
                                onClick={() => handleRestoreSnapshot(row.id)}
                                className="inline-flex h-[24px] items-center justify-center rounded-[5px] border border-[#FDE68A] bg-[#FFFBEB] px-2.5 text-[10px] font-semibold text-[#D97706] transition-colors hover:bg-[#FEF3C7]"
                              >
                                Restore
                              </button>
                            )}
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 text-[11px] text-[#94A3B8]">
                          {row.time}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-5 py-10 text-center text-[12px] text-[#94A3B8]"
                      >
                        No healing history matches &ldquo;{searchQuery}&rdquo;.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
