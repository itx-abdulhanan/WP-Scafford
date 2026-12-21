// src/pages/sites/siteDetail/ErrorLogsTab.jsx
import { useMemo, useState } from "react";
import Modal from "../../../components/ui/Modal";
import Button from "../../../components/ui/Button";

const ERROR_LOGS = [
  {
    id: "err-1",
    severity: "Critical",
    type: "Fatal",
    message: "Call to undefined function get_header()",
    file: "functions.php:42",
    detected: "5 min ago",
    status: "Detected",
  },
  {
    id: "err-2",
    severity: "High",
    type: "Warning",
    message: "Deprecated: Function create_function() is de...",
    file: "plugin.php:128",
    detected: "2 hrs ago",
    status: "Diagnosing",
  },
  {
    id: "err-3",
    severity: "Medium",
    type: "Notice",
    message: "Undefined variable: post_meta in template",
    file: "single.php:67",
    detected: "4 hrs ago",
    status: "Fixed",
  },
  {
    id: "err-4",
    severity: "Low",
    type: "Notice",
    message: "Trying to access array offset on value of ty...",
    file: "archive.php:23",
    detected: "8 hrs ago",
    status: "Fixed",
  },
  {
    id: "err-5",
    severity: "Critical",
    type: "WSOD",
    message: "White Screen of Death — Maximum execution ti...",
    file: "wp-cron.php:12",
    detected: "1 day ago",
    status: "Rollback",
  },
  {
    id: "err-6",
    severity: "High",
    type: "Error",
    message: "WordPress database error: Table does not exi...",
    file: "wp-db.php:2056",
    detected: "1 day ago",
    status: "Fixed",
  },
  {
    id: "err-7",
    severity: "Medium",
    type: "Warning",
    message: "Cannot modify header information — headers a...",
    file: "header.php:1",
    detected: "2 days ago",
    status: "Unresolved",
  },
  {
    id: "err-8",
    severity: "Low",
    type: "Notice",
    message: "Undefined index: sidebar_position in theme o...",
    file: "functions.php:210",
    detected: "3 days ago",
    status: "Fixed",
  },
  {
    id: "err-9",
    severity: "Low",
    type: "Notice",
    message: "Undefined index: sidebar_position in theme o...",
    file: "functions.php:210",
    detected: "3 days ago",
    status: "Fixed",
  },
  {
    id: "err-10",
    severity: "Low",
    type: "Notice",
    message: "Undefined index: sidebar_position in theme o...",
    file: "functions.php:210",
    detected: "3 days ago",
    status: "Fixed",
  },
];

const SEVERITY_BADGE = {
  Critical: "bg-[#FEF2F2] text-[#DC2626]",
  High: "bg-[#FFF7ED] text-[#EA580C]",
  Medium: "bg-[#FFFBEB] text-[#D97706]",
  Low: "bg-[#F1F5F9] text-[#64748B]",
};

const STATUS_COLOR = {
  Detected: "text-[#DC2626]",
  Diagnosing: "text-[#D97706]",
  Fixed: "text-[#16A34A]",
  Rollback: "text-[#7C3AED]",
  Unresolved: "text-[#DC2626]",
};

const FILTERS = ["All", "Critical", "High", "Medium", "Low"];

export default function ErrorLogsTab({ searchQuery = "" }) {
  const [severityFilter, setSeverityFilter] = useState("All");
  const [selectedError, setSelectedError] = useState(null);

  const filteredLogs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ERROR_LOGS.filter((log) => {
      const matchesSeverity =
        severityFilter === "All" || log.severity === severityFilter;
      const matchesQuery =
        !query ||
        log.message.toLowerCase().includes(query) ||
        log.file.toLowerCase().includes(query) ||
        log.type.toLowerCase().includes(query);
      return matchesSeverity && matchesQuery;
    });
  }, [severityFilter, searchQuery]);

  return (
    <div className="mx-auto w-full max-w-[1136px] space-y-5">
      {/* Header row (Figma Group 371: h 30px, r 6px, border #D1D9E5) */}
      <div className="flex flex-wrap items-center gap-4">
        <h2 className="text-[16px] font-bold tracking-[-0.01em] text-[#1A2030]">
          Error Logs
        </h2>

        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter errors by severity"
        >
          {FILTERS.map((filter) => {
            const isActive = severityFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSeverityFilter(filter)}
                className={`inline-flex h-[30px] items-center justify-center rounded-[6px] px-3 text-[11px] font-medium transition-colors ${
                  isActive
                    ? "bg-[#3B6EF5] text-white"
                    : "border border-[#D1D9E5] bg-white text-[#64748B] hover:bg-[#F8F9FC] hover:text-[#1A2030]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Error Logs Table */}
      <div className="overflow-hidden rounded-[12px] border border-[#E5EAF2] bg-white shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E5EAF2] bg-[#F8F9FC]">
                <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                  Severity
                </th>
                <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                  Type
                </th>
                <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                  Error Message
                </th>
                <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                  File / Line
                </th>
                <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                  Detected
                </th>
                <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                  Status
                </th>
                <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-[#F8FAFC]">
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <span
                        className={`inline-flex min-w-[56px] items-center justify-center rounded-[5px] px-2.5 py-1 text-[10px] font-semibold ${SEVERITY_BADGE[log.severity]}`}
                      >
                        {log.severity}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-[12px] font-medium text-[#64748B]">
                      {log.type}
                    </td>
                    <td className="max-w-[300px] truncate px-5 py-3.5 text-[12px] font-medium text-[#1A2030]">
                      {log.message}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono text-[11px] text-[#94A3B8]">
                      {log.file}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-[11px] text-[#94A3B8]">
                      {log.detected}
                    </td>
                    <td
                      className={`whitespace-nowrap px-5 py-3.5 text-[11px] font-semibold ${STATUS_COLOR[log.status] || "text-[#64748B]"}`}
                    >
                      {log.status}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => setSelectedError(log)}
                        className="inline-flex h-[28px] items-center justify-center rounded-[6px] border border-[#D1D9E5] bg-white px-3 text-[11px] font-medium text-[#1A2030] transition-colors hover:bg-[#F8F9FC]"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-[12px] text-[#94A3B8]"
                  >
                    No error logs match your current filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Error Detail Modal */}
      <Modal
        isOpen={Boolean(selectedError)}
        onClose={() => setSelectedError(null)}
        title="Error Details"
        subtitle={selectedError ? `${selectedError.type} · ${selectedError.file}` : ""}
        maxWidth="max-w-[520px]"
      >
        {selectedError && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center rounded-[5px] px-2.5 py-1 text-[11px] font-semibold ${SEVERITY_BADGE[selectedError.severity]}`}
              >
                {selectedError.severity}
              </span>
              <span
                className={`text-[12px] font-semibold ${STATUS_COLOR[selectedError.status]}`}
              >
                {selectedError.status}
              </span>
              <span className="ml-auto text-[11px] text-[#94A3B8]">
                Detected {selectedError.detected}
              </span>
            </div>

            <div className="rounded-[8px] border border-[#E5EAF2] bg-[#F8F9FC] p-3.5 font-mono text-[12px] text-[#1A2030]">
              {selectedError.message}
            </div>

            <div className="flex justify-end">
              <Button type="button" onClick={() => setSelectedError(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
