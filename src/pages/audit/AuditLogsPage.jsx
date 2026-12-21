// src/pages/audit/AuditLogsPage.jsx
import { useMemo, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";

const AUDIT_LOGS = [
  {
    id: "aud-1",
    action: "deployment.created",
    tone: "green",
    user: "Muhammad Waleed",
    site: "starter-blog.com",
    ip: "203.0.113.50",
    timestamp: "Jun 15, 10:30:00 AM",
    payload: { deploymentId: "D-014", type: "Plugin Install", target: "starter-blog.com" },
  },
  {
    id: "aud-2",
    action: "prompt.submitted",
    tone: "purple",
    user: "Muhammad Waleed",
    site: "starter-blog.com",
    ip: "203.0.113.50",
    timestamp: "Jun 15, 10:29:45 AM",
    payload: { promptId: "P-208", title: "Contact Form Plugin", model: "wp-scaffold-v2" },
  },
  {
    id: "aud-3",
    action: "self_heal.initiated",
    tone: "amber",
    user: "System",
    site: "client-starter.dev",
    ip: "10.0.0.1",
    timestamp: "Jun 15, 10:25:00 AM",
    payload: { incidentId: "INC-44", strategy: "rollback_plugin", site: "client-starter.dev" },
  },
  {
    id: "aud-4",
    action: "error.detected",
    tone: "red",
    user: "System",
    site: "client-starter.dev",
    ip: "10.0.0.1",
    timestamp: "Jun 15, 10:24:55 AM",
    payload: { severity: "Critical", file: "functions.php:42", error: "Call to undefined function get_header()" },
  },
  {
    id: "aud-5",
    action: "site.connected",
    tone: "green",
    user: "Muhammad Waleed",
    site: "shop.client.com",
    ip: "203.0.113.50",
    timestamp: "Jun 15, 9:00:00 AM",
    payload: { site: "shop.client.com", wpVersion: "6.5.2", bridgeVersion: "1.4.0" },
  },
  {
    id: "aud-6",
    action: "auth.login",
    tone: "blue",
    user: "Muhammad Waleed",
    site: "—",
    ip: "203.0.113.50",
    timestamp: "Jun 15, 8:45:00 AM",
    payload: null,
  },
  {
    id: "aud-7",
    action: "token.rotated",
    tone: "purple",
    user: "System",
    site: "wp-blog.org",
    ip: "10.0.0.1",
    timestamp: "Jun 14, 11:00:00 PM",
    payload: { site: "wp-blog.org", rotationType: "scheduled_24h" },
  },
  {
    id: "aud-8",
    action: "deployment.rolled_back",
    tone: "red",
    user: "Muhammad Waleed",
    site: "news-portal.net",
    ip: "203.0.113.50",
    timestamp: "Jun 14, 4:30:00 PM",
    payload: { deploymentId: "D-010", reason: "Plugin compatibility issue" },
  },
  {
    id: "aud-9",
    action: "mfa.enabled",
    tone: "blue",
    user: "Muhammad Waleed",
    site: "—",
    ip: "203.0.113.50",
    timestamp: "Jun 14, 2:00:00 PM",
    payload: null,
  },
  {
    id: "aud-10",
    action: "subscription.upgraded",
    tone: "purple",
    user: "Muhammad Waleed",
    site: "—",
    ip: "203.0.113.50",
    timestamp: "Jun 13, 10:00:00 AM",
    payload: { previousPlan: "Free", newPlan: "Pro", amount: "$49/mo" },
  },
];

const ACTION_BADGE_STYLES = {
  green: "bg-[#EDFCF2] text-[#15803D]",
  purple: "bg-[#F3EEFF] text-[#7C3AED]",
  amber: "bg-[#FFFBEB] text-[#D97706]",
  red: "bg-[#FEF2F2] text-[#DC2626]",
  blue: "bg-[#EFF6FF] text-[#2563EB]",
};

export default function AuditLogsPage() {
  const [siteFilter, setSiteFilter] = useState("All Sites");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLog, setSelectedLog] = useState(null);

  const siteOptions = useMemo(() => {
    const unique = Array.from(
      new Set(AUDIT_LOGS.map((l) => l.site).filter((s) => s !== "—")),
    );
    return ["All Sites", ...unique];
  }, []);

  const filteredLogs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return AUDIT_LOGS.filter((log) => {
      const matchesSite =
        siteFilter === "All Sites" || log.site === siteFilter;
      const matchesQuery =
        !query ||
        log.action.toLowerCase().includes(query) ||
        log.user.toLowerCase().includes(query) ||
        log.site.toLowerCase().includes(query) ||
        log.ip.toLowerCase().includes(query);
      return matchesSite && matchesQuery;
    });
  }, [siteFilter, searchQuery]);

  const handleExportCsv = () => {
    const headers = ["Action", "User", "Site", "IP Address", "Timestamp"];
    const rows = filteredLogs.map((l) => [
      l.action,
      l.user,
      l.site,
      l.ip,
      `"${l.timestamp}"`,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "wp-scaffold-audit-log.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardLayout
      title="Audit Log"
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
    >
      {/* Figma Group 866: w 1136px, top 144px, left 272px */}
      <div className="mx-auto w-full max-w-[1136px] space-y-5">
        {/* Sub-header controls row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[12px] text-[#94A3B8]">
            Immutable record of all actions across your account
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              className="inline-flex h-[32px] items-center justify-center rounded-[6px] border border-[#D1D9E5] bg-white px-3 text-[11px] font-medium text-[#1A2030] transition-colors hover:bg-[#F8F9FC]"
            >
              Jun 1 — Jun 15, 2026
            </button>

            <select
              value={siteFilter}
              onChange={(e) => setSiteFilter(e.target.value)}
              aria-label="Filter audit logs by site"
              className="h-[32px] rounded-[6px] border border-[#D1D9E5] bg-white px-3 text-[11px] font-medium text-[#1A2030] outline-none transition-colors hover:bg-[#F8F9FC] focus:border-[#3B6EF5]"
            >
              {siteOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>

            <Button
              type="button"
              onClick={handleExportCsv}
              className="h-[32px] rounded-[6px] px-4 text-[11px]"
            >
              Export CSV
            </Button>
          </div>
        </div>

        {/* Audit Logs Table Card */}
        <div className="overflow-hidden rounded-[12px] border border-[#E5EAF2] bg-white shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E5EAF2] bg-[#F8F9FC]">
                  <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                    Action
                  </th>
                  <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                    User
                  </th>
                  <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                    Site
                  </th>
                  <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                    IP Address
                  </th>
                  <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                    Timestamp
                  </th>
                  <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                    Payload
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {filteredLogs.length > 0 ? (
                  filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-[#F8FAFC]">
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <span
                          className={`inline-flex items-center rounded-[5px] px-2.5 py-1 font-mono text-[10px] font-semibold ${ACTION_BADGE_STYLES[log.tone]}`}
                        >
                          {log.action}
                        </span>
                      </td>
                      <td
                        className={`whitespace-nowrap px-5 py-3.5 text-[12px] ${
                          log.user === "System"
                            ? "font-normal text-[#94A3B8]"
                            : "font-semibold text-[#1A2030]"
                        }`}
                      >
                        {log.user}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-[12px] text-[#64748B]">
                        {log.site}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 font-mono text-[11px] text-[#94A3B8]">
                        {log.ip}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-[11px] text-[#94A3B8]">
                        {log.timestamp}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        {log.payload ? (
                          <button
                            type="button"
                            onClick={() => setSelectedLog(log)}
                            className="inline-flex h-[28px] items-center justify-center rounded-[6px] border border-[#D1D9E5] bg-white px-3 text-[10px] font-semibold text-[#3B6EF5] transition-colors hover:bg-[#EFF6FF]"
                          >
                            View Payload
                          </button>
                        ) : (
                          <span className="text-[12px] text-[#94A3B8]">—</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-10 text-center text-[12px] text-[#94A3B8]"
                    >
                      No audit records match your current filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Payload Modal */}
      <Modal
        isOpen={Boolean(selectedLog)}
        onClose={() => setSelectedLog(null)}
        title={selectedLog ? selectedLog.action : "Event Payload"}
        subtitle={
          selectedLog ? `${selectedLog.user} · ${selectedLog.timestamp}` : ""
        }
        maxWidth="max-w-[520px]"
      >
        {selectedLog && (
          <div className="space-y-4">
            <pre className="overflow-x-auto rounded-[8px] border border-[#E5EAF2] bg-[#181E2C] p-4 font-mono text-[12px] leading-relaxed text-[#E2E8F0]">
              {JSON.stringify(selectedLog.payload, null, 2)}
            </pre>
            <div className="flex justify-end">
              <Button type="button" onClick={() => setSelectedLog(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
}
