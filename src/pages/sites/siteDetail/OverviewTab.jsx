// src/pages/sites/siteDetail/OverviewTab.jsx
import {
  ArrowRight,
  Calendar,
  CalendarSearch,
  Clock,
  Database,
  LayoutGrid,
  Play,
  Sun,
} from "lucide-react";

export function WordPressIcon({ className = "h-7 w-7" }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="12" stroke="#1A2030" strokeWidth="1.8" />
      <circle cx="14" cy="14" r="10.2" stroke="#1A2030" strokeWidth="0.9" />
      <path
        d="M5.7 11.4c0 .3.2.5.4.6.6.2 1.1.5 1.4 1.1l2.8 7.7L7.1 13.7a10.3 10.3 0 0 1-1.4-2.3Z"
        fill="#1A2030"
      />
      <path
        d="M14.3 14.9 11.1 24a9.8 9.8 0 0 0 5.9-.1l-2.7-9Zm4.4-5.9c.7.1 1.4 0 1.4 0 .6-.1.5-.9-.1-.9 0 0-1.9.1-3.1.1-1.1 0-3-.1-3-.1-.6 0-.7.9-.1.9 0 0 .6.1 1.2.1l1.8 4.9-2.5 7.5-4.2-12.4c.7-.1 1.3-.1 1.3-.1.6-.1.5-.9-.1-.9 0 0-1.9.1-3.1.1-.2 0-.5 0-.8-.1A10 10 0 0 1 22 8.7c-.8 0-1.5.5-1.5 1.5 0 .7.4 1.3.8 2 .3.5.7 1.2.7 2.2 0 .7-.3 1.5-.6 2.6l-.8 2.7-2.9-8.7Z"
        fill="#1A2030"
      />
    </svg>
  );
}

export function PhpIcon({ className = "h-7 w-7" }) {
  return (
    <svg
      viewBox="0 0 36 22"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="18" cy="11" rx="16.5" ry="9" fill="#1A2030" />
      <text
        x="18"
        y="14.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="10.5"
        fontWeight="700"
        fontStyle="italic"
        fontFamily="Inter, sans-serif"
      >
        php
      </text>
    </svg>
  );
}

const OVERVIEW_CARDS = [
  { id: "wp", title: "WordPress Version", value: "6.5.2", icon: WordPressIcon },
  { id: "php", title: "PHP Version", value: "8.2.14", icon: PhpIcon },
  { id: "db", title: "Database Size", value: "142 MB", icon: Database },
  { id: "uptime", title: "Uptime Status", value: "99.8% — Up", icon: Clock },
  { id: "connected", title: "Connected Since", value: "Jan 12, 2026", icon: Calendar },
  { id: "token", title: "Token Expires", value: "Jun 16, 2026", icon: CalendarSearch },
  { id: "plugins", title: "8 Plugins", value: "2 Active", icon: LayoutGrid },
  { id: "themes", title: "3 Themes", value: "1 Active", icon: Sun },
  { id: "deployments", title: "14 Deployments", value: "12 Successful", icon: Play },
];

const SITE_ACTIVITY = [
  {
    id: "sa-1",
    text: 'Plugin "Contact Form" deployed successfully',
    badge: "Success",
    time: "2 min ago",
    dot: "bg-[#16A34A]",
  },
  {
    id: "sa-2",
    text: "Health metrics snapshot recorded",
    badge: "Info",
    time: "3 hrs ago",
    dot: "bg-[#3B6EF5]",
  },
  {
    id: "sa-3",
    text: "Theme modification applied to child theme",
    badge: "Success",
    time: "6 hrs ago",
    dot: "bg-[#16A34A]",
  },
  {
    id: "sa-4",
    text: "Token automatically rotated",
    badge: "System",
    time: "8 hrs ago",
    dot: "bg-[#94A3B8]",
  },
  {
    id: "sa-5",
    text: "WordPress core updated to 6.5.2",
    badge: "Update",
    time: "9 hrs ago",
    dot: "bg-[#D97706]",
  },
  {
    id: "sa-6",
    text: "Health metrics snapshot recorded",
    badge: "Info",
    time: "11 hrs ago",
    dot: "bg-[#3B6EF5]",
  },
];

const BADGE_STYLES = {
  Success: "bg-[#EDFCF2] text-[#15803D]",
  Info: "bg-[#EFF6FF] text-[#2563EB]",
  System: "bg-[#F1F5F9] text-[#64748B]",
  Update: "bg-[#FFFBEB] text-[#D97706]",
};

export default function OverviewTab({ onViewAllActivity }) {
  return (
    <div className="mx-auto w-full max-w-[1136px] space-y-5">
      {/* 3x3 Metric Grid (Figma Group 272: 1136px × 370px, gap 20px) */}
      <section
        aria-label="Site overview metrics"
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {OVERVIEW_CARDS.map((card) => {
          const Icon = card.icon;
          const isBrandSvg = card.id === "wp" || card.id === "php";
          return (
            <div
              key={card.id}
              className="flex min-h-[110px] items-center gap-4 rounded-[12px] border border-[#E5EAF2] bg-white px-6 py-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center text-[#1A2030]">
                {isBrandSvg ? (
                  <Icon className={card.id === "php" ? "h-6 w-8" : "h-7 w-7"} />
                ) : (
                  <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                )}
              </span>

              <div className="min-w-0">
                <p className="truncate text-[14px] font-bold leading-snug text-[#1A2030]">
                  {card.title}
                </p>
                <p className="mt-0.5 truncate text-[12px] font-normal text-[#64748B]">
                  {card.value}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Recent Site Activity Card (Figma Group 279: 1096px inner width) */}
      <section className="rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-[14px] font-bold tracking-[-0.01em] text-[#1A2030]">
            Recent Site Activity
          </h2>
          <button
            type="button"
            onClick={onViewAllActivity}
            className="inline-flex items-center gap-1 text-[12px] font-medium text-[#3B6EF5] hover:underline"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        </div>

        <ul className="divide-y divide-[#F1F5F9]">
          {SITE_ACTIVITY.map((item) => (
            <li
              key={item.id}
              className="flex min-h-[44px] flex-wrap items-center justify-between gap-3 py-2"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${item.dot}`}
                  aria-hidden="true"
                />
                <span className="truncate text-[12px] font-medium text-[#1A2030]">
                  {item.text}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-4">
                <span
                  className={`inline-flex min-w-[54px] items-center justify-center rounded-[5px] px-2 py-0.5 text-[10px] font-semibold ${
                    BADGE_STYLES[item.badge] || "bg-slate-100 text-slate-600"
                  }`}
                >
                  {item.badge}
                </span>
                <span className="w-[62px] text-right text-[11px] text-[#94A3B8]">
                  {item.time}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
