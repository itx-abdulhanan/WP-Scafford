// src/pages/deployments/DeploymentsListPage.jsx
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Globe, Play, Undo2, X } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";

const INITIAL_DEPLOYMENTS = [
  {
    id: "D-142",
    code: "#D-142",
    site: "starter-blog.com",
    type: "Plugin Install",
    status: "Success",
    deployedAt: "Jun 15, 10:30 AM",
    completedAt: "10:31 AM",
    rollback: "Available",
    canRollback: true,
    duration: "42 seconds",
  },
  {
    id: "D-141",
    code: "#D-141",
    site: "shop.client.com",
    type: "Code Snippet",
    status: "Success",
    deployedAt: "Jun 15, 9:15 AM",
    completedAt: "9:15 AM",
    rollback: "Available",
    canRollback: true,
    duration: "18 seconds",
  },
  {
    id: "D-140",
    code: "#D-140",
    site: "client-starter.dev",
    type: "Auto Fix",
    status: "Pending",
    deployedAt: "Jun 15, 10:25 AM",
    completedAt: "—",
    rollback: "—",
    canRollback: false,
    duration: "In progress",
  },
  {
    id: "D-139",
    code: "#D-139",
    site: "wp-blog.org",
    type: "Plugin Update",
    status: "Success",
    deployedAt: "Jun 14, 3:20 PM",
    completedAt: "3:21 PM",
    rollback: "Available",
    canRollback: true,
    duration: "36 seconds",
  },
  {
    id: "D-138",
    code: "#D-138",
    site: "portfolio.dev",
    type: "Theme Mod",
    status: "Failed",
    deployedAt: "Jun 14, 2:15 PM",
    completedAt: "2:16 PM",
    rollback: "Restored",
    canRollback: false,
    duration: "29 seconds",
  },
  {
    id: "D-137",
    code: "#D-137",
    site: "news-portal.net",
    type: "Plugin Install",
    status: "Rolled Back",
    deployedAt: "Jun 14, 11:00 AM",
    completedAt: "11:02 AM",
    rollback: "Used",
    canRollback: false,
    duration: "1m 14s",
  },
  {
    id: "D-136",
    code: "#D-136",
    site: "agency-landing.io",
    type: "Code Snippet",
    status: "Success",
    deployedAt: "Jun 13, 4:45 PM",
    completedAt: "4:46 PM",
    rollback: "Expired",
    canRollback: false,
    duration: "24 seconds",
  },
  {
    id: "D-135",
    code: "#D-135",
    site: "starter-blog.com",
    type: "Auto Fix",
    status: "Success",
    deployedAt: "Jun 13, 8:00 AM",
    completedAt: "8:01 AM",
    rollback: "Expired",
    canRollback: false,
    duration: "31 seconds",
  },
  {
    id: "D-134",
    code: "#D-134",
    site: "ecommerce-hub.com",
    type: "Plugin Install",
    status: "Success",
    deployedAt: "Jun 12, 2:30 PM",
    completedAt: "2:31 PM",
    rollback: "Expired",
    canRollback: false,
    duration: "48 seconds",
  },
  {
    id: "D-133",
    code: "#D-133",
    site: "tech-blog.dev",
    type: "Theme Mod",
    status: "Failed",
    deployedAt: "Jun 12, 10:00 AM",
    completedAt: "10:01 AM",
    rollback: "Restored",
    canRollback: false,
    duration: "27 seconds",
  },
];

const KPI_CARDS = [
  {
    id: "total",
    value: "142",
    label: "Total Deployments",
    badge: "+8 this week",
    badgeStyle: "bg-[#F3EEFF] text-[#7C3AED]",
    iconBg: "bg-[#F3EEFF] text-[#7C3AED]",
    icon: Play,
  },
  {
    id: "success",
    value: "128",
    label: "Successful",
    badge: "90.1%",
    badgeStyle: "bg-[#EDFCF2] text-[#16A34A]",
    iconBg: "bg-[#EDFCF2] text-[#16A34A]",
    icon: Check,
  },
  {
    id: "failed",
    value: "9",
    label: "Failed",
    badge: "6.3%",
    badgeStyle: "bg-[#FEF2F2] text-[#DC2626]",
    iconBg: "bg-[#FEF2F2] text-[#DC2626]",
    icon: X,
  },
  {
    id: "rolled-back",
    value: "5",
    label: "Rolled Back",
    badge: "3.5%",
    badgeStyle: "bg-[#FFFBEB] text-[#D97706]",
    iconBg: "bg-[#FFFBEB] text-[#D97706]",
    icon: Undo2,
  },
];

const TYPE_STYLES = {
  "Plugin Install": "bg-[#F3EEFF] text-[#7C3AED]",
  "Plugin Update": "bg-[#F3EEFF] text-[#7C3AED]",
  "Code Snippet": "bg-[#FFFBEB] text-[#D97706]",
  "Auto Fix": "bg-[#EDFCF2] text-[#15803D]",
  "Theme Mod": "bg-[#EFF6FF] text-[#2563EB]",
};

const STATUS_STYLES = {
  Success: { pill: "bg-[#EDFCF2] text-[#15803D]", dot: "bg-[#16A34A]" },
  Pending: { pill: "bg-[#FFFBEB] text-[#D97706]", dot: "bg-[#D97706]" },
  Failed: { pill: "bg-[#FEF2F2] text-[#DC2626]", dot: "bg-[#DC2626]" },
  "Rolled Back": { pill: "bg-[#FFFBEB] text-[#D97706]", dot: "bg-[#D97706]" },
};

const ROLLBACK_TEXT = {
  Available: "text-[#16A34A]",
  Restored: "text-[#D97706]",
  Used: "text-[#D97706]",
  Expired: "text-[#94A3B8]",
  "—": "text-[#94A3B8]",
};

const FILTER_TABS = [
  { id: "All", label: "All (142)" },
  { id: "Success", label: "Success (128)" },
  { id: "Failed", label: "Failed (9)" },
  { id: "Rolled Back", label: "Rolled Back (5)" },
  { id: "Pending", label: "Pending (0)" },
];

export default function DeploymentsListPage() {
  const navigate = useNavigate();

  const [deployments, setDeployments] = useState(INITIAL_DEPLOYMENTS);
  const [statusFilter, setStatusFilter] = useState("All");
  const [siteFilter, setSiteFilter] = useState("All Sites");
  const [searchQuery, setSearchQuery] = useState("");

  const siteOptions = useMemo(() => {
    return ["All Sites", ...Array.from(new Set(deployments.map((d) => d.site)))];
  }, [deployments]);

  const filteredDeployments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return deployments.filter((dep) => {
      const matchesStatus =
        statusFilter === "All" || dep.status === statusFilter;
      const matchesSite =
        siteFilter === "All Sites" || dep.site === siteFilter;
      const matchesQuery =
        !query ||
        dep.code.toLowerCase().includes(query) ||
        dep.site.toLowerCase().includes(query) ||
        dep.type.toLowerCase().includes(query);
      return matchesStatus && matchesSite && matchesQuery;
    });
  }, [deployments, statusFilter, siteFilter, searchQuery]);

  const handleRollback = (id) => {
    setDeployments((prev) =>
      prev.map((dep) =>
        dep.id === id
          ? {
              ...dep,
              status: "Rolled Back",
              rollback: "Used",
              canRollback: false,
            }
          : dep,
      ),
    );
  };

  const handleExportCsv = () => {
    const headers = [
      "ID",
      "Site",
      "Type",
      "Status",
      "Deployed At",
      "Completed",
      "Rollback",
    ];
    const rows = filteredDeployments.map((d) => [
      d.code,
      d.site,
      d.type,
      d.status,
      `"${d.deployedAt}"`,
      `"${d.completedAt}"`,
      d.rollback,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "wp-scaffold-deployments.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardLayout
      title="Deployments"
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <div className="mx-auto w-full max-w-[1136px] space-y-5">
        {/* 4 KPI Summary Cards */}
        <section
          aria-label="Deployment summary metrics"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {KPI_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="flex min-h-[104px] items-start justify-between gap-3 rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] ${card.iconBg}`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[22px] font-bold leading-none tracking-[-0.02em] text-[#1A2030]">
                      {card.value}
                    </p>
                    <p className="mt-1.5 whitespace-nowrap text-[11px] text-[#94A3B8]">
                      {card.label}
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-[5px] px-2 py-0.5 text-[10px] font-semibold ${card.badgeStyle}`}
                >
                  {card.badge}
                </span>
              </div>
            );
          })}
        </section>

        {/* Filter & Export Bar (Figma Group 661: 1136px × 32px, border #D1D9E5) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter deployments by status"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`inline-flex h-[32px] items-center justify-center rounded-[6px] px-3 text-[11px] font-medium transition-colors ${
                    isActive
                      ? "bg-[#3B6EF5] text-white"
                      : "border border-[#D1D9E5] bg-white text-[#64748B] hover:bg-[#F8F9FC] hover:text-[#1A2030]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center">
            <div className="relative flex items-center">
              <Globe
                className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#64748B]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <select
                value={siteFilter}
                onChange={(e) => setSiteFilter(e.target.value)}
                aria-label="Filter deployments by site"
                className="h-[32px] rounded-l-[6px] border border-r-0 border-[#D1D9E5] bg-white pl-7 pr-3 text-[11px] font-medium text-[#1A2030] outline-none hover:bg-[#F8F9FC] focus:border-[#3B6EF5]"
              >
                {siteOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex h-[32px] items-center justify-center rounded-r-[6px] bg-[#3B6EF5] px-4 text-[11px] font-semibold text-white transition-colors hover:bg-[#2F5FE0]"
            >
              Export CSV
            </button>
          </div>
        </div>

        {/* Deployments Table */}
        <div className="overflow-hidden rounded-[12px] border border-[#E5EAF2] bg-white shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E5EAF2] bg-[#F8F9FC]">
                  <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                    ID
                  </th>
                  <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                    Site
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
                {filteredDeployments.length > 0 ? (
                  filteredDeployments.map((dep) => {
                    const statusStyle =
                      STATUS_STYLES[dep.status] || STATUS_STYLES.Success;
                    return (
                      <tr key={dep.id} className="hover:bg-[#F8FAFC]">
                        <td className="whitespace-nowrap px-5 py-3.5 text-[12px] font-semibold text-[#3B6EF5]">
                          {dep.code}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5">
                          <div className="flex items-center gap-2">
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#16A34A]"
                              aria-hidden="true"
                            />
                            <span className="text-[12px] font-medium text-[#1A2030]">
                              {dep.site}
                            </span>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5">
                          <span
                            className={`inline-flex items-center rounded-[5px] px-2.5 py-0.5 text-[10px] font-semibold ${
                              TYPE_STYLES[dep.type] ||
                              "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {dep.type}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-[5px] px-2.5 py-0.5 text-[10px] font-semibold ${statusStyle.pill}`}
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
                              onClick={() =>
                                navigate(`/deployments/${dep.id}`, {
                                  state: { deployment: dep },
                                })
                              }
                              className="inline-flex h-[28px] items-center justify-center rounded-[6px] border border-[#D1D9E5] bg-white px-3 text-[11px] font-medium text-[#1A2030] transition-colors hover:bg-[#F8F9FC]"
                            >
                              Details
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
                      colSpan={8}
                      className="px-5 py-10 text-center text-[12px] text-[#94A3B8]"
                    >
                      No deployments match your current filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
