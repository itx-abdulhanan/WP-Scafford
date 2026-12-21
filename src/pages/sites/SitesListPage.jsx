// src/pages/sites/SitesListPage.jsx
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Button from "../../components/ui/Button";
import Table from "../../components/ui/Table";
import ConnectSiteModal from "../../components/sites/ConnectSiteModal";

const INITIAL_SITES = [
  {
    id: "site-1",
    name: "starter-blog.com",
    url: "https://starter-blog.com",
    status: "Active",
    lastCheck: "5 min ago",
    connectedAt: "Jan 12, 2026",
  },
  {
    id: "site-2",
    name: "client-starter.dev",
    url: "https://client-starter.dev",
    status: "Critical",
    lastCheck: "8 min ago",
    connectedAt: "Feb 3, 2026",
  },
  {
    id: "site-3",
    name: "wp-blog.org",
    url: "https://wp-blog.org",
    status: "Active",
    lastCheck: "12 min ago",
    connectedAt: "Mar 15, 2026",
  },
  {
    id: "site-4",
    name: "shop.client.com",
    url: "https://shop.client.com",
    status: "Active",
    lastCheck: "15 min ago",
    connectedAt: "Mar 20, 2026",
  },
  {
    id: "site-5",
    name: "portfolio.dev",
    url: "https://portfolio.dev",
    status: "Active",
    lastCheck: "18 min ago",
    connectedAt: "Apr 5, 2026",
  },
  {
    id: "site-6",
    name: "news-portal.net",
    url: "https://news-portal.net",
    status: "Active",
    lastCheck: "20 min ago",
    connectedAt: "Apr 22, 2026",
  },
  {
    id: "site-7",
    name: "agency-landing.io",
    url: "https://agency-landing.io",
    status: "Active",
    lastCheck: "22 min ago",
    connectedAt: "May 1, 2026",
  },
  {
    id: "site-8",
    name: "ecommerce-hub.com",
    url: "https://ecommerce-hub.com",
    status: "Active",
    lastCheck: "25 min ago",
    connectedAt: "May 10, 2026",
  },
  {
    id: "site-9",
    name: "tech-blog.dev",
    url: "https://tech-blog.dev",
    status: "Active",
    lastCheck: "30 min ago",
    connectedAt: "May 18, 2026",
  },
  {
    id: "site-10",
    name: "client-portal.org",
    url: "https://client-portal.org",
    status: "Active",
    lastCheck: "45 min ago",
    connectedAt: "Jun 2, 2026",
  },
  {
    id: "site-11",
    name: "blog-archive.net",
    url: "https://blog-archive.net",
    status: "Active",
    lastCheck: "1 hr ago",
    connectedAt: "Jun 14, 2026",
  },
  {
    id: "site-12",
    name: "legacy-store.com",
    url: "https://legacy-store.com",
    status: "Inactive",
    lastCheck: "2 days ago",
    connectedAt: "Jun 20, 2026",
  },
];

const STATUS_STYLES = {
  Active: {
    pill: "bg-[#EDFCF2] text-[#15803D]",
    dot: "bg-[#16A34A]",
  },
  Critical: {
    pill: "bg-[#FEF2F2] text-[#DC2626]",
    dot: "bg-[#DC2626]",
  },
  Inactive: {
    pill: "bg-[#F1F5F9] text-[#64748B]",
    dot: "bg-[#94A3B8]",
  },
};

export default function SitesListPage() {
  const navigate = useNavigate();
  const [sites, setSites] = useState(INITIAL_SITES);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isConnectOpen, setIsConnectOpen] = useState(false);

  const counts = useMemo(() => {
    return {
      All: sites.length,
      Active: sites.filter((s) => s.status === "Active").length,
      Critical: sites.filter((s) => s.status === "Critical").length,
      Inactive: sites.filter((s) => s.status === "Inactive").length,
    };
  }, [sites]);

  const filteredSites = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return sites.filter((site) => {
      const matchesStatus =
        activeFilter === "All" || site.status === activeFilter;
      const matchesQuery =
        !query ||
        site.name.toLowerCase().includes(query) ||
        site.url.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [sites, activeFilter, searchQuery]);

  const handleDisconnect = (siteId) => {
    setSites((prev) => prev.filter((site) => site.id !== siteId));
  };

  const handleSiteAdded = ({ domain, url }) => {
    setSites((prev) => {
      if (prev.some((s) => s.name.toLowerCase() === domain.toLowerCase())) {
        return prev;
      }
      return [
        {
          id: `site-${Date.now()}`,
          name: domain,
          url,
          status: "Active",
          lastCheck: "Just now",
          connectedAt: "Dec 20, 2026",
        },
        ...prev,
      ];
    });
  };

  const columns = [
    {
      key: "name",
      label: "Site Name",
      render: (site) => (
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-[#F1F4F9] text-[11px] font-semibold uppercase text-[#64748B]">
            {site.name.charAt(0)}
          </span>
          <span className="font-semibold text-[#1A2030]">{site.name}</span>
        </div>
      ),
    },
    {
      key: "url",
      label: "URL",
      cellClassName: "text-[12px] text-[#64748B]",
    },
    {
      key: "status",
      label: "Status",
      render: (site) => {
        const style = STATUS_STYLES[site.status] || STATUS_STYLES.Inactive;
        return (
          <span
            className={`inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 text-[11px] font-medium ${style.pill}`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
              aria-hidden="true"
            />
            {site.status}
          </span>
        );
      },
    },
    {
      key: "lastCheck",
      label: "Last Health Check",
      cellClassName: "text-[12px] text-[#64748B]",
    },
    {
      key: "connectedAt",
      label: "Connected",
      cellClassName: "text-[12px] text-[#64748B]",
    },
    {
      key: "actions",
      label: "Actions",
      render: (site) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate(`/sites/${encodeURIComponent(site.name)}`, { state: { site } })}
            className="inline-flex h-[28px] items-center justify-center rounded-[6px] border border-[#D1D9E5] bg-white px-3 text-[12px] font-medium text-[#1A2030] transition-colors hover:bg-[#F8F9FC]"
          >
            View
          </button>
          <button
            type="button"
            onClick={() => handleDisconnect(site.id)}
            className="inline-flex h-[28px] items-center justify-center rounded-[6px] border border-[#FCA5A5] bg-white px-3 text-[12px] font-medium text-[#DC2626] transition-colors hover:bg-[#FEF2F2]"
          >
            Disconnect
          </button>
        </div>
      ),
    },
  ];

  const filterTabs = ["All", "Active", "Critical", "Inactive"];

  return (
    <DashboardLayout
      title="Sites"
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <div className="mx-auto w-full max-w-[1136px] space-y-5">
        {/* Header bar: Connected Sites + Filter Pills + Connect Site button */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#1A2030]">
              Connected Sites
            </h2>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter sites by status">
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab)}
                    className={`inline-flex h-[30px] items-center justify-center rounded-[6px] px-3 text-[12px] font-medium transition-colors ${
                      isActive
                        ? "bg-[#3B6EF5] text-white"
                        : "border border-[#D1D9E5] bg-white text-[#64748B] hover:bg-[#F8F9FC] hover:text-[#1A2030]"
                    }`}
                  >
                    {tab} ({counts[tab]})
                  </button>
                );
              })}
            </div>
          </div>

          <Button
            type="button"
            onClick={() => setIsConnectOpen(true)}
            className="h-[38px] px-4"
          >
            <Plus className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
            <span>Connect Site</span>
          </Button>
        </div>

        {/* Connected Sites Table */}
        <Table
          columns={columns}
          data={filteredSites}
          emptyMessage="No WordPress sites match your current filter."
        />
      </div>

      {/* 3-step Connect New WordPress Site Modal */}
      <ConnectSiteModal
        isOpen={isConnectOpen}
        onClose={() => setIsConnectOpen(false)}
        onSiteAdded={handleSiteAdded}
      />
    </DashboardLayout>
  );
}
