// src/pages/ai/PromptHistoryPage.jsx
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";

const SUBMITTED_PROMPTS = [
  {
    id: "ph-1",
    text: "Create a real estate listing system with pos...",
    fullText:
      "Create a real estate listing system with custom post types and taxonomies",
    site: "starter-blog.com",
    codeType: "Plugin",
    status: "Completed",
    submitted: "Jun 15, 10:30 AM",
    resultType: "code",
  },
  {
    id: "ph-2",
    text: "Add Meta Ads pixel tracking code to header",
    fullText: "Add Meta Ads pixel tracking code to header",
    site: "shop.client.com",
    codeType: "Snippet",
    status: "Completed",
    submitted: "Jun 15, 9:15 AM",
    resultType: "code",
  },
  {
    id: "ph-3",
    text: "Generate WooCommerce discount coupon system",
    fullText: "Generate WooCommerce discount coupon system",
    site: "shop.client.com",
    codeType: "Plugin",
    status: "In Progress",
    submitted: "Jun 15, 9:00 AM",
    resultType: "progress",
  },
  {
    id: "ph-4",
    text: "Modify WPForms field labels to Spanish",
    fullText: "Modify WPForms field labels to Spanish",
    site: "portfolio.dev",
    codeType: "Snippet",
    status: "Completed",
    submitted: "Jun 14, 4:30 PM",
    resultType: "code",
  },
  {
    id: "ph-5",
    text: "Create contact form plugin with email valida...",
    fullText: "Create contact form plugin with email validation",
    site: "starter-blog.com",
    codeType: "Plugin",
    status: "Failed",
    submitted: "Jun 14, 2:00 PM",
    resultType: "errors",
  },
  {
    id: "ph-6",
    text: "Fix header spacing issue in child theme",
    fullText: "Fix header spacing issue in child theme",
    site: "wp-blog.org",
    codeType: "Theme Mod",
    status: "Completed",
    submitted: "Jun 12, 11:20 AM",
    resultType: "code",
  },
  {
    id: "ph-7",
    text: "Add custom post type for team members page",
    fullText: "Add custom post type for team members page",
    site: "agency-landing.io",
    codeType: "Plugin",
    status: "Completed",
    submitted: "Jun 11, 3:45 PM",
    resultType: "code",
  },
  {
    id: "ph-8",
    text: "Inject Google Analytics 4 tracking code",
    fullText: "Inject Google Analytics 4 tracking code",
    site: "news-portal.net",
    codeType: "Snippet",
    status: "Completed",
    submitted: "Jun 10, 9:00 AM",
    resultType: "code",
  },
  {
    id: "ph-9",
    text: "Create custom taxonomy for product categorie...",
    fullText: "Create custom taxonomy for product categories",
    site: "shop.client.com",
    codeType: "Plugin",
    status: "Failed",
    submitted: "Jun 9, 2:15 PM",
    resultType: "errors",
  },
  {
    id: "ph-10",
    text: "Build FAQ accordion shortcode plugin",
    fullText: "Build FAQ accordion shortcode plugin",
    site: "starter-blog.com",
    codeType: "Plugin",
    status: "Completed",
    submitted: "Jun 8, 10:30 AM",
    resultType: "code",
  },
];

const FILTER_TABS = [
  { id: "All", label: "All (24)" },
  { id: "Completed", label: "Completed (18)" },
  { id: "In Progress", label: "Processing (2)" },
  { id: "Failed", label: "Failed (4)" },
];

const CODE_TYPE_BADGE = {
  Plugin: "bg-[#F3EEFF] text-[#7C3AED]",
  Snippet: "bg-[#FFFBEB] text-[#D97706]",
  "Theme Mod": "bg-[#EDFCF2] text-[#15803D]",
};

const STATUS_BADGE = {
  Completed: { pill: "bg-[#EDFCF2] text-[#15803D]", dot: "bg-[#16A34A]" },
  "In Progress": { pill: "bg-[#FFFBEB] text-[#D97706]", dot: "bg-[#D97706]" },
  Failed: { pill: "bg-[#FEF2F2] text-[#DC2626]", dot: "bg-[#DC2626]" },
};

export default function PromptHistoryPage() {
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPrompts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SUBMITTED_PROMPTS.filter((item) => {
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchesQuery =
        !query ||
        item.text.toLowerCase().includes(query) ||
        item.fullText.toLowerCase().includes(query) ||
        item.site.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [statusFilter, searchQuery]);

  return (
    <DashboardLayout
      title="Prompt History"
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <div className="mx-auto w-full max-w-[1136px] space-y-5">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <h2 className="text-[16px] font-bold tracking-[-0.01em] text-[#1A2030]">
              All Submitted Prompts
            </h2>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter prompts by status"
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
                    className={`inline-flex h-[30px] items-center justify-center rounded-[6px] px-3 text-[11px] font-medium transition-colors ${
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
          </div>

          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prompts..."
              aria-label="Search submitted prompts"
              className="h-[34px] w-[220px] rounded-[8px] border border-[#D1D9E5] bg-white pl-8 pr-3 text-[11.5px] text-[#1A2030] outline-none placeholder:text-[#94A3B8] focus:border-[#3B6EF5]"
            />
          </div>
        </div>

        {/* Prompts Table */}
        <div className="overflow-hidden rounded-[12px] border border-[#E5EAF2] bg-white shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E5EAF2] bg-[#F8F9FC]">
                  <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                    Prompt Text
                  </th>
                  <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                    Target Site
                  </th>
                  <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                    Code Type
                  </th>
                  <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                    Status
                  </th>
                  <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                    Submitted
                  </th>
                  <th className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold text-[#94A3B8]">
                    Result
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {filteredPrompts.length > 0 ? (
                  filteredPrompts.map((row) => {
                    const statusStyle =
                      STATUS_BADGE[row.status] || STATUS_BADGE.Completed;
                    return (
                      <tr key={row.id} className="hover:bg-[#F8FAFC]">
                        <td className="max-w-[320px] truncate px-5 py-3.5 text-[12px] font-medium text-[#1A2030]">
                          {row.text}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 text-[12px] text-[#64748B]">
                          {row.site}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5">
                          <span
                            className={`inline-flex items-center rounded-[5px] px-2.5 py-0.5 text-[10px] font-semibold ${
                              CODE_TYPE_BADGE[row.codeType] ||
                              "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {row.codeType}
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
                            {row.status}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 text-[11px] text-[#94A3B8]">
                          {row.submitted}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3.5 text-[11px] font-semibold">
                          {row.resultType === "code" ? (
                            <button
                              type="button"
                              onClick={() =>
                                navigate("/ai-prompts/interface", {
                                  state: {
                                    prompt: {
                                      fullPrompt: row.fullText,
                                      site: row.site,
                                      codeType: row.codeType,
                                      submitted: row.submitted,
                                    },
                                  },
                                })
                              }
                              className="text-[#3B6EF5] hover:underline"
                            >
                              View Code →
                            </button>
                          ) : row.resultType === "errors" ? (
                            <button
                              type="button"
                              onClick={() =>
                                navigate("/ai-prompts/interface", {
                                  state: {
                                    prompt: {
                                      fullPrompt: row.fullText,
                                      site: row.site,
                                      codeType: row.codeType,
                                      submitted: row.submitted,
                                    },
                                  },
                                })
                              }
                              className="text-[#3B6EF5] hover:underline"
                            >
                              View Errors →
                            </button>
                          ) : (
                            <span className="font-normal text-[#94A3B8]">
                              In Progress...
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-10 text-center text-[12px] text-[#94A3B8]"
                    >
                      No prompts match your current filter.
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
