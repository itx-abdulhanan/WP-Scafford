// src/components/layout/Topbar.jsx
import { Bell, Menu, Search } from "lucide-react";

export default function Topbar({
  title = "Dashboard",
  leftContent = null,
  searchValue = "",
  onSearchChange,
  onMenuClick,
}) {
  return (
    <header className="sticky top-0 z-20 flex h-[64px] w-full items-center justify-between gap-4 border-b border-[#E5EAF2] bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-md p-1.5 text-[#475569] hover:bg-[#F5F7FA] lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        {leftContent ? (
          <div className="flex min-w-0 items-center gap-4">{leftContent}</div>
        ) : (
          <h1 className="truncate text-[20px] font-bold tracking-[-0.02em] text-[#1A2030]">
            {title}
          </h1>
        )}
      </div>

      {/* Right controls group (Figma Group 92: 374px × 34px) */}
      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search sites, prompts..."
            aria-label="Search sites and prompts"
            className="h-[34px] w-[220px] rounded-[8px] border border-[#D1D9E5] bg-[#F8F9FC] pl-8 pr-3 text-[12px] text-[#1A2030] outline-none transition-colors placeholder:text-[#94A3B8] focus:border-[#3B6EF5] focus:bg-white focus:ring-2 focus:ring-[#3B6EF5]/15 md:w-[286px]"
          />
        </div>

        {/* Notification bell (Figma Group 79: 32px × 32px, #F5F7FA) */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5F7FA] text-[#1A2030] transition-colors hover:bg-[#E9EEF5]"
        >
          <Bell className="h-4 w-4" strokeWidth={1.8} />
          <span
            className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#E54747]"
            aria-hidden="true"
          />
        </button>

        {/* User avatar */}
        <button
          type="button"
          aria-label="User profile"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3B6EF5] text-[13px] font-bold text-white transition-colors hover:bg-[#2F5FE0]"
        >
          W
        </button>
      </div>
    </header>
  );
}
