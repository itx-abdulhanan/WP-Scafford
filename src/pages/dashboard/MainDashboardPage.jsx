// src/pages/dashboard/MainDashboardPage.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  FileCode2,
  Globe,
  HeartPulse,
  Play,
  Plus,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";

const KPI_CARDS = [
  {
    id: "total-sites",
    value: "12",
    label: "Total Sites",
    trend: "+2",
    icon: Globe,
    iconBg: "bg-[#F0EEFD]",
    iconColor: "text-[#1A2030]",
  },
  {
    id: "healthy-sites",
    value: "10",
    label: "Healthy Sites",
    icon: HeartPulse,
    iconBg: "bg-[#EDFCF2]",
    iconColor: "text-[#1A2030]",
  },
  {
    id: "critical",
    value: "01",
    label: "Critical",
    icon: ShieldAlert,
    iconBg: "bg-[#FEECEC]",
    iconColor: "text-[#1A2030]",
  },
  {
    id: "active-prompts",
    value: "24",
    label: "Active Prompts",
    trend: "+2",
    icon: FileCode2,
    iconBg: "bg-[#FEF6E7]",
    iconColor: "text-[#1A2030]",
  },
];

const RECENT_ACTIVITY = [
  {
    id: "act-1",
    title: "Plugin deployed to starter-blog.com",
    time: "2 min ago",
    status: "Success",
    icon: Play,
  },
  {
    id: "act-2",
    title: 'AI generated "Contact Form Plugin"',
    time: "15 min ago",
    status: "Completed",
    icon: Sparkles,
  },
  {
    id: "act-3",
    title: "Critical error on client-starter.dev",
    time: "32 min ago",
    status: "Critical",
    icon: ShieldAlert,
  },
  {
    id: "act-4",
    title: "Self-healing fixed wp-blog.org",
    time: "1 hr ago",
    status: "Resolved",
    icon: HeartPulse,
  },
  {
    id: "act-5",
    title: "New site connected: shop.client.com",
    time: "2 hrs ago",
    status: "Active",
    icon: CheckCircle2,
  },
  {
    id: "act-6",
    title: "Theme mod deployed to portfolio.dev",
    time: "3 hrs ago",
    status: "Success",
    icon: Play,
  },
  {
    id: "act-7",
    title: 'AI generated "Real Estate Listings"',
    time: "5 hrs ago",
    status: "Completed",
    icon: Sparkles,
  },
];

const RECENT_DEPLOYMENTS = [
  {
    id: "dep-1",
    domain: "starter-blog.com",
    type: "Plugin Install",
    time: "2 min ago",
    status: "Success",
  },
  {
    id: "dep-2",
    domain: "client-starter.dev",
    type: "Theme Mod",
    time: "45 min ago",
    status: "Failed",
  },
  {
    id: "dep-3",
    domain: "wp-blog.org",
    type: "Auto Fix",
    time: "1 hr ago",
    status: "Success",
  },
  {
    id: "dep-4",
    domain: "shop.client.com",
    type: "Code Snippet",
    time: "3 hrs ago",
    status: "Success",
  },
  {
    id: "dep-5",
    domain: "portfolio.dev",
    type: "Plugin Update",
    time: "5 hrs ago",
    status: "Success",
  },
  {
    id: "dep-6",
    domain: "news-portal.net",
    type: "Plugin Install",
    time: "8 hrs ago",
    status: "Rolled Back",
  },
  {
    id: "dep-7",
    domain: "starter-blog.com",
    type: "Plugin Install",
    time: "10 hrs ago",
    status: "Success",
  },
];

const ACTIVITY_BADGE_STYLES = {
  Success: "bg-[#EDFCF2] text-[#15803D]",
  Completed: "bg-[#EDFCF2] text-[#15803D]",
  Resolved: "bg-[#EDFCF2] text-[#15803D]",
  Critical: "bg-[#FEF2F2] text-[#DC2626]",
  Active: "bg-[#EFF6FF] text-[#2563EB]",
};

const DEPLOYMENT_STATUS_STYLES = {
  Success: { dot: "bg-[#16A34A]", text: "text-[#16A34A]" },
  Failed: { dot: "bg-[#DC2626]", text: "text-[#DC2626]" },
  "Rolled Back": { dot: "bg-[#D97706]", text: "text-[#D97706]" },
};

export default function MainDashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const query = searchQuery.trim().toLowerCase();

  const filteredActivity = query
    ? RECENT_ACTIVITY.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.status.toLowerCase().includes(query),
    )
    : RECENT_ACTIVITY;

  const filteredDeployments = query
    ? RECENT_DEPLOYMENTS.filter(
      (item) =>
        item.domain.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query) ||
        item.status.toLowerCase().includes(query),
    )
    : RECENT_DEPLOYMENTS;

  return (
    <DashboardLayout
      title="Dashboard"
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <div className="mx-auto w-full max-w-[1136px] space-y-6">
        {/* Critical Alert Banner (Figma Group 81: h 52px, border #E54747) */}
        <div
          role="alert"
          className="flex min-h-[52px] flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#E54747] bg-[#FEF2F2] px-4 py-2.5"
        >
          <div className="flex min-w-0 items-center gap-2.5 text-[13px] font-medium text-[#E54747]">
            <AlertCircle
              className="h-4 w-4 shrink-0"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span className="truncate">
              1 critical error detected on client-starter.dev — Self-healing
              initiated
            </span>
          </div>

          <Link
            to="/alerts"
            className="inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold text-[#E54747] hover:underline"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
          </Link>
        </div>

        {/* KPI Cards Row (Figma Group 108: 4 × 269px × 132px, gap 20px) */}
        <section
          aria-label="Key metrics"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {KPI_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="flex h-[132px] flex-col justify-between rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_4px_rgba(15,23,42,0.04)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${card.iconBg} ${card.iconColor}`}
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </span>

                  {card.trend && (
                    <span className="inline-flex items-center rounded-full bg-[#EDFCF2] px-2 py-0.5 text-[11px] font-semibold text-[#16A34A]">
                      {card.trend}
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-2.5">
                  <span className="text-[28px] font-bold leading-none tracking-[-0.02em] text-[#1A2030]">
                    {card.value}
                  </span>
                  <span className="text-[12px] font-normal text-[#64748B]">
                    {card.label}
                  </span>
                </div>
              </div>
            );
          })}
        </section>

        {/* Connect Site Banner (Figma Group 112: h 68px) */}
        <section className="flex min-h-[68px] flex-wrap items-center justify-between gap-4 rounded-[12px] border border-[#E5EAF2] bg-white px-5 py-3 shadow-[0_1px_4px_rgba(15,23,42,0.04)]">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center text-[#3B6EF5]">
              <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="text-[14px] font-semibold leading-snug text-[#1A2030]">
                Connect a New WordPress Site
              </h2>
              <p className="text-[12px] leading-snug text-[#64748B]">
                Install the bridge plugin and link your site in under 2 minutes
              </p>
            </div>
          </div>

          <Link
            to="/sites"
            className="inline-flex h-[38px] shrink-0 items-center justify-center rounded-[8px] bg-[#3B6EF5] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2F5FE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6EF5]/40 focus-visible:ring-offset-2"
          >
            Connect Site
          </Link>
        </section>

        {/* Bottom 2-Column Grid (Figma: ~614px / 502px, gap 20px) */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.22fr_1fr]">
          {/* Recent Activity Card */}
          <div className="flex min-w-0 flex-col rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_4px_rgba(15,23,42,0.04)]">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#1A2030]">
                Recent Activity
              </h2>
              <Link
                to="/audit-logs"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#3B6EF5] hover:underline"
              >
                <span>View All</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Link>
            </div>

            <ul className="divide-y divide-[#F1F5F9]">
              {filteredActivity.length > 0 ? (
                filteredActivity.map((item) => {
                  const Icon = item.icon;
                  const badgeStyle =
                    ACTIVITY_BADGE_STYLES[item.status] ||
                    "bg-slate-100 text-slate-600";
                  return (
                    <li
                      key={item.id}
                      className="flex min-h-[54px] items-center justify-between gap-3 py-2"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[#E5EAF2] bg-[#F8F9FC] text-[#64748B]">
                          <Icon className="h-4 w-4" strokeWidth={1.75} />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-medium leading-snug text-[#1A2030]">
                            {item.title}
                          </p>
                          <p className="text-[11px] leading-snug text-[#94A3B8]">
                            {item.time}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`inline-flex shrink-0 items-center rounded-[6px] px-2.5 py-1 text-[11px] font-medium ${badgeStyle}`}
                      >
                        {item.status}
                      </span>
                    </li>
                  );
                })
              ) : (
                <li className="py-8 text-center text-[12px] text-[#94A3B8]">
                  No activity matches &ldquo;{searchQuery}&rdquo;.
                </li>
              )}
            </ul>
          </div>

          {/* Recent Deployments Card (Figma Group 156: w 502px, rows h 46px) */}
          <div className="flex min-w-0 flex-col rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_4px_rgba(15,23,42,0.04)]">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#1A2030]">
                Recent Deployments
              </h2>
              <Link
                to="/deployments"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#3B6EF5] hover:underline"
              >
                <span>View All</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Link>
            </div>

            <ul className="divide-y divide-[#F1F5F9]">
              {filteredDeployments.length > 0 ? (
                filteredDeployments.map((item) => {
                  const statusStyle = DEPLOYMENT_STATUS_STYLES[item.status] || {
                    dot: "bg-slate-400",
                    text: "text-slate-600",
                  };
                  return (
                    <li
                      key={item.id}
                      className="flex h-[54px] items-center justify-between gap-3"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${statusStyle.dot}`}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-semibold leading-snug text-[#1A2030]">
                            {item.domain}
                          </p>
                          <p className="text-[11px] leading-snug text-[#94A3B8]">
                            {item.type}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-[11px] leading-snug text-[#94A3B8]">
                          {item.time}
                        </p>
                        <p
                          className={`text-[11px] font-semibold leading-snug ${statusStyle.text}`}
                        >
                          {item.status}
                        </p>
                      </div>
                    </li>
                  );
                })
              ) : (
                <li className="py-8 text-center text-[12px] text-[#94A3B8]">
                  No deployments match &ldquo;{searchQuery}&rdquo;.
                </li>
              )}
            </ul>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
