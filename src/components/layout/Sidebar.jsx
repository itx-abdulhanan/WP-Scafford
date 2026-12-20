// src/components/layout/Sidebar.jsx
import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  Globe,
  FileCode2,
  Play,
  ShieldAlert,
  HeartPulse,
  CircleDollarSign,
  Settings,
  ScrollText,
  X,
} from "lucide-react";

const PRIMARY_NAV = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutGrid },
  { label: "Sites", to: "/sites", icon: Globe },
  { label: "AI Prompts", to: "/ai-prompts", icon: FileCode2 },
  { label: "Deployments", to: "/deployments", icon: Play },
  { label: "Error Center", to: "/alerts", icon: ShieldAlert },
  { label: "Self-Healing", to: "/self-healing", icon: HeartPulse },
];

const SECONDARY_NAV = [
  { label: "Subscription", to: "/billing", icon: CircleDollarSign },
  { label: "Settings", to: "/settings", icon: Settings },
  { label: "Audit Log", to: "/audit-logs", icon: ScrollText },
];

function BrandLogo() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3B6EF5]">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 7h16" />
        <path d="M5.5 7l2.2 10L12 9.5l4.3 7.5L18.5 7" />
        <path d="M4 17h16" opacity="0.35" />
      </svg>
    </span>
  );
}

function NavItem({ item, onNavigate }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      onClick={onNavigate}
      className={({ isActive }) =>
        [
          "flex h-[40px] items-center gap-3 rounded-[8px] px-3 text-[13px] font-medium transition-colors",
          isActive
            ? "bg-[#262E3F] text-white"
            : "text-[#9EA8B8] hover:bg-white/[0.04] hover:text-white",
        ].join(" ")
      }
    >
      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span className="truncate">{item.label}</span>
    </NavLink>
  );
}

export default function Sidebar({ mobileOpen = false, onClose }) {
  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={[
          "fixed inset-y-0 left-0 z-40 flex w-[240px] flex-col justify-between bg-[#181E2C] text-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <div>
          {/* Top brand header (64px tall to align with Topbar) */}
          <div className="flex h-[64px] items-center justify-between px-4">
            <div className="flex items-center gap-2.5">
              <BrandLogo />
              <span className="text-[15px] font-bold tracking-[-0.01em] text-white">
                WP-Scaffold AI
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="rounded-md p-1 text-[#9EA8B8] hover:bg-white/10 hover:text-white lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Primary nav (216px inner width: left 12px + right 12px, top 68px) */}
          <nav className="mt-1 space-y-1.5 px-3" aria-label="Main navigation">
            {PRIMARY_NAV.map((item) => (
              <NavItem key={item.to} item={item} onNavigate={onClose} />
            ))}
          </nav>

          {/* Divider */}
          <div className="mx-3 my-6 h-px bg-[#2A3244]" aria-hidden="true" />

          {/* Secondary nav (top ~385px) */}
          <nav className="space-y-1.5 px-3" aria-label="Account navigation">
            {SECONDARY_NAV.map((item) => (
              <NavItem key={item.to} item={item} onNavigate={onClose} />
            ))}
          </nav>
        </div>

        {/* Bottom user profile card */}
        <div className="p-3">
          <div className="flex items-center gap-2.5 rounded-[10px] bg-[#222938] px-3 py-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3B6EF5] text-[13px] font-bold text-white">
              W
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-semibold leading-tight text-white">
                Muhammad Waleed
              </p>
              <p className="truncate text-[10px] leading-tight text-[#9EA8B8]">
                waleedurahman@gmail.com
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
