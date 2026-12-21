// src/components/layout/DashboardLayout.jsx
import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function DashboardLayout({
  title = "Dashboard",
  topbarLeft = null,
  subHeader = null,
  searchValue = "",
  onSearchChange,
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-[#F5F7FA]">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          title={title}
          leftContent={topbarLeft}
          searchValue={searchValue}
          onSearchChange={onSearchChange}
          onMenuClick={() => setMobileOpen(true)}
        />

        {subHeader}

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
