// src/pages/sites/siteDetail/DeploymentsTab.jsx
import { useState } from "react";
import Modal from "../../../components/ui/Modal";
import Button from "../../../components/ui/Button";

const INITIAL_DEPLOYMENTS = [
  {
    id: "dep-14",
    code: "#D-014",
    type: "Plugin Install",
    status: "Success",
    deployedAt: "Jun 15, 10:30 AM",
    completedAt: "Jun 15, 10:31 AM",
    rollback: "Available",
    canRollback: true,
  },
  {
    id: "dep-13",
    code: "#D-013",
    type: "Theme Mod",
    status: "Success",
    deployedAt: "Jun 14, 3:20 PM",
    completedAt: "Jun 14, 3:21 PM",
    rollback: "Available",
    canRollback: true,
  },
  {
    id: "dep-12",
    code: "#D-012",
    type: "Auto Fix",
    status: "Success",
    deployedAt: "Jun 13, 8:00 AM",
    completedAt: "Jun 13, 8:01 AM",
    rollback: "Available",
    canRollback: true,
  },
  {
    id: "dep-11",
    code: "#D-011",
    type: "Code Snippet",
    status: "Failed",
    deployedAt: "Jun 12, 2:15 PM",
    completedAt: "Jun 12, 2:16 PM",
    rollback: "Restored",
    canRollback: false,
  },
  {
    id: "dep-10",
    code: "#D-010",
    type: "Plugin Install",
    status: "Rolled Back",
    deployedAt: "Jun 11, 11:00 AM",
    completedAt: "Jun 11, 11:02 AM",
    rollback: "Used",
    canRollback: false,
  },
  {
    id: "dep-9",
    code: "#D-009",
    type: "Plugin Update",
    status: "Success",
    deployedAt: "Jun 10, 9:30 AM",
    completedAt: "Jun 10, 9:31 AM",
    rollback: "Available",
    canRollback: true,
  },
  {
    id: "dep-8",
    code: "#D-008",
    type: "Theme Mod",
    status: "Success",
    deployedAt: "Jun 9, 4:45 PM",
    completedAt: "Jun 9, 4:46 PM",
    rollback: "Expired",
    canRollback: false,
  },
  {
    id: "dep-7a",
    code: "#D-007",
    type: "Auto Fix",
    status: "Success",
    deployedAt: "Jun 8, 7:20 AM",
    completedAt: "Jun 8, 7:21 AM",
    rollback: "Expired",
    canRollback: false,
  },
  {
    id: "dep-7b",
    code: "#D-007",
    type: "Auto Fix",
    status: "Success",
    deployedAt: "Jun 8, 7:20 AM",
    completedAt: "Jun 8, 7:21 AM",
    rollback: "Expired",
    canRollback: false,
  },
  {
    id: "dep-7c",
    code: "#D-007",
    type: "Auto Fix",
    status: "Success",
    deployedAt: "Jun 8, 7:20 AM",
    completedAt: "Jun 8, 7:21 AM",
    rollback: "Expired",
    canRollback: false,
  },
];

const STATUS_BADGE = {
  Success: { pill: "bg-[#EDFCF2] text-[#15803D]", dot: "bg-[#16A34A]" },
  Failed: { pill: "bg-[#FEF2F2] text-[#DC2626]", dot: "bg-[#DC2626]" },
  "Rolled Back": { pill: "bg-[#FFFBEB] text-[#D97706]", dot: "bg-[#D97706]" },
};

const ROLLBACK_TEXT = {
  Available: "text-[#16A34A]",
  Restored: "text-[#D97706]",
  Used: "text-[#D97706]",
  Expired: "text-[#94A3B8]",
};

export default function DeploymentsTab({ searchQuery = "" }) {
  const [deployments, setDeployments] = useState(INITIAL_DEPLOYMENTS);
  const [activeLog, setActiveLog] = useState(null);

  const query = searchQuery.trim().toLowerCase();
  const filtered = query
    ? deployments.filter(
        (d) =>
          d.code.toLowerCase().includes(query) ||
          d.type.toLowerCase().includes(query) ||
          d.status.toLowerCase().includes(query),
      )
    : deployments;

  const handleRollback = (id) => {
    setDeployments((prev) =>
      prev.map((dep) =>
        dep.id === id
          ? { ...dep, status: "Rolled Back", rollback: "Used", canRollback: false }
          : dep,
      ),
    );
  };

  return (
    <div className="mx-auto w-full max-w-[1136px] space-y-5">
      <h2 className="text-[16px] font-bold tracking-[-0.01em] text-[#1A2030]">
        Deployment History
      </h2>

      <div className="overflow-hidden rounded-[12px] border border-[#E5EAF2] bg-white shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E5EAF2] bg-[#F8F9FC]">
                <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                  ID
                </th>
                <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                  Type
                </th>
                <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                  Status
                </th>
                <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                  Deployed At
                </th>
                <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                  Completed
                </th>
                <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                  Rollback
                </th>
                <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {filtered.length > 0 ? (
                filtered.map((dep) => {
                  const statusStyle =
                    STATUS_BADGE[dep.status] || STATUS_BADGE.Success;
                  return (
                    <tr key={dep.id} className="hover:bg-[#F8FAFC]">
                      <td className="whitespace-nowrap px-5 py-3.5 text-[12px] font-semibold text-[#3B6EF5]">
                        {dep.code}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-[12px] font-medium text-[#1A2030]">
                        {dep.type}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-[5px] px-2.5 py-1 text-[10px] font-semibold ${statusStyle.pill}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
                            aria-hidden="true"
                          />
                          {dep.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-[11px] text-[#94A3B8]">
                        {dep.deployedAt}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-[11px] text-[#94A3B8]">
                        {dep.completedAt}
                      </td>
                      <td
                        className={`whitespace-nowrap px-5 py-3.5 text-[11px] font-semibold ${
                          ROLLBACK_TEXT[dep.rollback] || "text-[#94A3B8]"
                        }`}
                      >
                        {dep.rollback}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveLog(dep)}
                            className="inline-flex h-[28px] items-center justify-center rounded-[6px] border border-[#D1D9E5] bg-white px-3 text-[11px] font-medium text-[#1A2030] transition-colors hover:bg-[#F8F9FC]"
                          >
                            Logs
                          </button>
                          {dep.canRollback && (
                            <button
                              type="button"
                              onClick={() => handleRollback(dep.id)}
                              className="inline-flex h-[28px] items-center justify-center rounded-[6px] border border-[#FCD34D] bg-[#FFFBEB] px-3 text-[11px] font-medium text-[#D97706] transition-colors hover:bg-[#FEF3C7]"
                            >
                              Rollback
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-[12px] text-[#94A3B8]"
                  >
                    No deployments match &ldquo;{searchQuery}&rdquo;.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Logs Modal */}
      <Modal
        isOpen={Boolean(activeLog)}
        onClose={() => setActiveLog(null)}
        title={activeLog ? `Deployment Logs — ${activeLog.code}` : "Deployment Logs"}
        subtitle={activeLog ? `${activeLog.type} · ${activeLog.deployedAt}` : ""}
        maxWidth="max-w-[520px]"
      >
        {activeLog && (
          <div className="space-y-4">
            <pre className="overflow-x-auto rounded-[8px] border border-[#E5EAF2] bg-[#181E2C] p-4 font-mono text-[11px] leading-relaxed text-[#E2E8F0]">
              {`[${activeLog.deployedAt}] Initializing ${activeLog.type}...\n[${activeLog.deployedAt}] Verifying bridge token & checksum...\n[${activeLog.completedAt}] Final status: ${activeLog.status}`}
            </pre>
            <div className="flex justify-end">
              <Button type="button" onClick={() => setActiveLog(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
