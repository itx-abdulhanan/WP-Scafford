// src/pages/alerts/ErrorAlertsCenterPage.jsx
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, Check, Hourglass, ShieldAlert } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";

const INITIAL_ALERTS = [
  {
    id: "alert-1",
    severity: "Critical",
    site: "client-starter.dev",
    message: "Call to undefined function get_header() in functions.php:42",
    time: "5 min ago",
    status: "Detected",
    actionType: "Diagnose",
    diagnosis:
      "Theme template is invoking get_header() before WordPress core template-loader initialization.",
  },
  {
    id: "alert-2",
    severity: "Critical",
    site: "client-starter.dev",
    message: "White Screen of Death — Maximum execution time of 30s exceeded",
    time: "1 day ago",
    status: "Rollback",
    actionType: "View Fix",
    diagnosis:
      "Infinite loop triggered by incompatible plugin hook. Rolled back to pre-deployment snapshot #D-010.",
  },
  {
    id: "alert-3",
    severity: "Critical",
    site: "news-portal.net",
    message: "WordPress database error: Table wp_posts doesn't exist",
    time: "2 days ago",
    status: "Resolved",
    actionType: "View Fix",
    diagnosis:
      "Database table prefix mismatch repaired and InnoDB table index restored via WP-CLI db repair.",
  },
  {
    id: "alert-4",
    severity: "High",
    site: "wp-blog.org",
    message: "Deprecated: Function create_function() is deprecated",
    time: "2 hrs ago",
    status: "Diagnosing",
    actionType: "Diagnose",
    diagnosis:
      "Legacy widget callback in custom-widgets.php uses create_function() on PHP 8.2. Anonymous closure patch ready.",
  },
  {
    id: "alert-5",
    severity: "High",
    site: "shop.client.com",
    message: "PHP Fatal error: Allowed memory size of 134217728 bytes exhausted",
    time: "4 hrs ago",
    status: "Fixed",
    actionType: "View Fix",
    diagnosis:
      "Conflicting WooCommerce cache preloader disabled and WP_MEMORY_LIMIT increased to 256M.",
  },
  {
    id: "alert-6",
    severity: "Medium",
    site: "starter-blog.com",
    message: "Notice: Undefined variable $post_meta in single.php:67",
    time: "4 hrs ago",
    status: "Fixed",
    actionType: "View Fix",
    diagnosis:
      "Added null-coalescing guard ($post_meta ?? []) before loop rendering in single.php:67.",
  },
  {
    id: "alert-7",
    severity: "Low",
    site: "portfolio.dev",
    message: "Trying to access array offset on value of type null in archive.php:23",
    time: "8 hrs ago",
    status: "Unresolved",
    actionType: "Diagnose",
    diagnosis:
      "Archive query returned empty term metadata on uncategorized posts. Needs isset() check in archive.php:23.",
  },
];

const KPI_CARDS = [
  {
    id: "total-errors",
    value: "23",
    label: "Total Errors",
    icon: ShieldAlert,
    iconBg: "bg-[#FEF2F2] text-[#E54747]",
  },
  {
    id: "critical-errors",
    value: "3",
    label: "Critical",
    badge: "+1 today",
    icon: AlertTriangle,
    iconBg: "bg-[#FEF2F2] text-[#DC2626]",
  },
  {
    id: "unresolved-errors",
    value: "7",
    label: "Unresolved",
    icon: Hourglass,
    iconBg: "bg-[#FFFBEB] text-[#D97706]",
  },
  {
    id: "resolved-errors",
    value: "16",
    label: "Resolved (7d)",
    icon: Check,
    iconBg: "bg-[#EDFCF2] text-[#16A34A]",
  },
];

const SEVERITY_ACCENT = {
  Critical: "border-l-[#E54747]",
  High: "border-l-[#F59E0B]",
  Medium: "border-l-[#FBBF24]",
  Low: "border-l-[#CBD5E1]",
};

const SEVERITY_PILL = {
  Critical: "bg-[#FEF2F2] text-[#DC2626]",
  High: "bg-[#FFF7ED] text-[#EA580C]",
  Medium: "bg-[#FFFBEB] text-[#D97706]",
  Low: "bg-[#F1F5F9] text-[#64748B]",
};

const STATUS_PILL = {
  Detected: { pill: "bg-[#FEF2F2] text-[#DC2626]", dot: "bg-[#DC2626]" },
  Rollback: { pill: "bg-[#F3EEFF] text-[#7C3AED]", dot: "bg-[#7C3AED]" },
  Resolved: { pill: "bg-[#EDFCF2] text-[#15803D]", dot: "bg-[#16A34A]" },
  Diagnosing: { pill: "bg-[#FFFBEB] text-[#D97706]", dot: "bg-[#D97706]" },
  Fixed: { pill: "bg-[#EDFCF2] text-[#15803D]", dot: "bg-[#16A34A]" },
  Unresolved: { pill: "bg-[#FEF2F2] text-[#DC2626]", dot: "bg-[#DC2626]" },
};

const SEVERITY_FILTERS = ["All Severities", "Critical", "High", "Medium", "Low"];

export default function ErrorAlertsCenterPage() {
  const navigate = useNavigate();

  const [alerts] = useState(INITIAL_ALERTS);
  const [severityFilter, setSeverityFilter] = useState("All Severities");
  const [siteFilter, setSiteFilter] = useState("All Sites");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAlert, setSelectedAlert] = useState(null);

  const siteOptions = useMemo(() => {
    return ["All Sites", ...Array.from(new Set(alerts.map((a) => a.site)))];
  }, [alerts]);

  const filteredAlerts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return alerts.filter((alert) => {
      const matchesSeverity =
        severityFilter === "All Severities" || alert.severity === severityFilter;
      const matchesSite =
        siteFilter === "All Sites" || alert.site === siteFilter;
      const matchesQuery =
        !query ||
        alert.site.toLowerCase().includes(query) ||
        alert.message.toLowerCase().includes(query) ||
        alert.status.toLowerCase().includes(query);
      return matchesSeverity && matchesSite && matchesQuery;
    });
  }, [alerts, severityFilter, siteFilter, searchQuery]);

  return (
    <DashboardLayout
      title="Error & Alerts Center"
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <div className="mx-auto w-full max-w-[1136px] space-y-5">
        {/* 4 KPI Cards */}
        <section
          aria-label="Error summary metrics"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {KPI_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="flex min-h-[82px] items-start justify-between gap-3 rounded-[12px] border border-[#E5EAF2] bg-white px-5 py-4 shadow-[0_1px_8px_rgba(0,0,0,0.03)]"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] ${card.iconBg}`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[20px] font-bold leading-none tracking-[-0.02em] text-[#1A2030]">
                      {card.value}
                    </p>
                    <p className="mt-1.5 whitespace-nowrap text-[11px] text-[#94A3B8]">
                      {card.label}
                    </p>
                  </div>
                </div>

                {card.badge && (
                  <span className="inline-flex shrink-0 items-center rounded-[5px] bg-[#FEF2F2] px-2 py-0.5 text-[10px] font-semibold text-[#DC2626]">
                    {card.badge}
                  </span>
                )}
              </div>
            );
          })}
        </section>

        {/* Filter Bar (Figma Group 757: 1136px × 32px, Group 696: 400px × 30px) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-medium text-[#64748B]">
              Filter:
            </span>
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Filter errors by severity"
            >
              {SEVERITY_FILTERS.map((filter) => {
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

          <select
            value={siteFilter}
            onChange={(e) => setSiteFilter(e.target.value)}
            aria-label="Filter alerts by site"
            className="h-[32px] min-w-[148px] rounded-[6px] border border-[#D1D9E5] bg-white px-3 text-[11px] font-medium text-[#1A2030] outline-none transition-colors hover:bg-[#F8F9FC] focus:border-[#3B6EF5]"
          >
            {siteOptions.map((site) => (
              <option key={site} value={site}>
                {site}
              </option>
            ))}
          </select>
        </div>

        {/* Alerts Card List */}
        <div className="space-y-3">
          {filteredAlerts.length > 0 ? (
            filteredAlerts.map((alert) => {
              const statusStyle =
                STATUS_PILL[alert.status] || STATUS_PILL.Detected;
              const isDiagnose = alert.actionType === "Diagnose";

              return (
                <article
                  key={alert.id}
                  className={`flex flex-col justify-between gap-4 rounded-[10px] border border-[#E5EAF2] border-l-[3px] bg-white px-5 py-4 shadow-[0_1px_8px_rgba(0,0,0,0.03)] sm:flex-row sm:items-center ${
                    SEVERITY_ACCENT[alert.severity] || "border-l-[#CBD5E1]"
                  }`}
                >
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex items-center rounded-[5px] px-2 py-0.5 text-[10px] font-semibold ${
                          SEVERITY_PILL[alert.severity] || SEVERITY_PILL.Low
                        }`}
                      >
                        {alert.severity}
                      </span>
                      <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#16A34A]"
                          aria-hidden="true"
                        />
                        {alert.site}
                      </span>
                    </div>

                    <p className="truncate text-[12.5px] font-medium text-[#1A2030]">
                      {alert.message}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
                    <span className="w-[62px] text-right text-[11px] text-[#94A3B8]">
                      {alert.time}
                    </span>

                    <span
                      className={`inline-flex min-w-[82px] items-center justify-center gap-1.5 rounded-[5px] px-2.5 py-1 text-[10px] font-semibold ${statusStyle.pill}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
                        aria-hidden="true"
                      />
                      {alert.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedAlert(alert)}
                      className={`inline-flex h-[30px] min-w-[74px] items-center justify-center rounded-[6px] px-3.5 text-[11px] font-semibold transition-colors ${
                        isDiagnose
                          ? "bg-[#3B6EF5] text-white hover:bg-[#2F5FE0]"
                          : "border border-[#D1D9E5] bg-[#EFF6FF] text-[#3B6EF5] hover:bg-[#DBEAFE]"
                      }`}
                    >
                      {alert.actionType}
                    </button>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="rounded-[12px] border border-[#E5EAF2] bg-white px-5 py-10 text-center text-[12px] text-[#94A3B8]">
              No alerts match your current filter.
            </div>
          )}
        </div>
      </div>

      {/* Diagnose / View Fix Modal */}
      <Modal
        isOpen={Boolean(selectedAlert)}
        onClose={() => setSelectedAlert(null)}
        title={
          selectedAlert
            ? `${selectedAlert.actionType} — ${selectedAlert.site}`
            : "Alert Details"
        }
        subtitle={
          selectedAlert
            ? `${selectedAlert.severity} Severity · ${selectedAlert.time}`
            : ""
        }
        maxWidth="max-w-[520px]"
      >
        {selectedAlert && (
          <div className="space-y-4">
            <div className="rounded-[8px] border border-[#E5EAF2] bg-[#F8F9FC] p-3.5 font-mono text-[12px] text-[#1A2030]">
              {selectedAlert.message}
            </div>

            <p className="text-[12.5px] leading-relaxed text-[#475569]">
              {selectedAlert.diagnosis}
            </p>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setSelectedAlert(null)}
              >
                Close
              </Button>
              {selectedAlert.actionType === "Diagnose" && (
                <Button
                  type="button"
                  onClick={() => {
                    setSelectedAlert(null);
                    navigate("/self-healing");
                  }}
                >
                  Open Self-Healing
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
}
