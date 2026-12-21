// src/pages/sites/siteDetail/SiteDetailPage.jsx
import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import Tabs from "../../../components/ui/Tabs";
import OverviewTab from "./OverviewTab";
import PluginsThemesTab from "./PluginsThemesTab";
import HealthMetricsTab from "./HealthMetricsTab";
import ErrorLogsTab from "./ErrorLogsTab";
import DeploymentsTab from "./DeploymentsTab";
import SettingsTab from "./SettingsTab";

const DETAIL_TABS = [
  { id: "overview", label: "Overview" },
  { id: "plugins-themes", label: "Plugins & Themes" },
  { id: "health-metrics", label: "Health Metrics" },
  { id: "error-logs", label: "Error Logs" },
  { id: "deployments", label: "Deployments" },
  { id: "settings", label: "Settings" },
];

const STATUS_PILL_STYLES = {
  Active: { pill: "bg-[#EDFCF2] text-[#15803D]", dot: "bg-[#16A34A]" },
  Critical: { pill: "bg-[#FEF2F2] text-[#DC2626]", dot: "bg-[#DC2626]" },
  Inactive: { pill: "bg-[#F1F5F9] text-[#64748B]", dot: "bg-[#94A3B8]" },
};

function formatSiteTitle(slug) {
  if (!slug) return "Starter Blog";
  return slug
    .replace(/\.(com|dev|org|net|io)$/i, "")
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function SiteDetailPage() {
  const { siteId } = useParams();
  const location = useLocation();
  const routeSite = location.state?.site;

  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");

  const siteName = routeSite?.name
    ? formatSiteTitle(routeSite.name)
    : siteId && siteId !== "starter-blog.com"
      ? formatSiteTitle(siteId)
      : "Starter Blog";
  const siteUrl = routeSite?.url || `https://${siteId || "starter-blog.com"}`;
  const siteStatus = routeSite?.status || "Active";
  const statusStyle = STATUS_PILL_STYLES[siteStatus] || STATUS_PILL_STYLES.Active;

  const topbarLeft = (
    <>
      <Link
        to="/sites"
        className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-medium text-[#3B6EF5] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
        <span>Sites</span>
      </Link>

      <div className="flex min-w-0 items-center gap-3">
        <div className="min-w-0">
          <h1 className="truncate text-[17px] font-bold leading-tight tracking-[-0.02em] text-[#1A2030]">
            {siteName}
          </h1>
          <p className="truncate text-[11px] leading-tight text-[#94A3B8]">
            {siteUrl}
          </p>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-[6px] px-2.5 py-1 text-[11px] font-medium ${statusStyle.pill}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
            aria-hidden="true"
          />
          {siteStatus}
        </span>
      </div>
    </>
  );

  const subHeader = (
    <Tabs tabs={DETAIL_TABS} activeTab={activeTab} onChange={setActiveTab} />
  );

  return (
    <DashboardLayout
      title={siteName}
      topbarLeft={topbarLeft}
      subHeader={subHeader}
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
    >
      {activeTab === "overview" && (
        <OverviewTab onViewAllActivity={() => setActiveTab("deployments")} />
      )}
      {activeTab === "plugins-themes" && (
        <PluginsThemesTab searchQuery={searchQuery} />
      )}
      {activeTab === "health-metrics" && <HealthMetricsTab />}
      {activeTab === "error-logs" && <ErrorLogsTab searchQuery={searchQuery} />}
      {activeTab === "deployments" && (
        <DeploymentsTab searchQuery={searchQuery} />
      )}
      {activeTab === "settings" && <SettingsTab />}
    </DashboardLayout>
  );
}
