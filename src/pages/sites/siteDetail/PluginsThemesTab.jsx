// src/pages/sites/siteDetail/PluginsThemesTab.jsx
import { LayoutGrid, Sun } from "lucide-react";

const PLUGINS = [
  { id: "p-1", name: "WPForms Lite", version: "v1.8.7", status: "Active" },
  { id: "p-2", name: "Yoast SEO", version: "v22.3", status: "Active" },
  { id: "p-3", name: "WooCommerce", version: "v8.9.1", status: "Active" },
  { id: "p-4", name: "Elementor", version: "v3.21.5", status: "Active" },
  { id: "p-5", name: "Wordfence Security", version: "v7.11.4", status: "Active" },
  { id: "p-6", name: "UpdraftPlus", version: "v1.24.3", status: "Active" },
  { id: "p-7", name: "Akismet Anti-spam", version: "v5.3", status: "Active" },
  { id: "p-8", name: "Contact Form 7", version: "v5.9.5", status: "Active" },
  { id: "p-9", name: "Classic Editor", version: "v1.6.3", status: "Inactive" },
  { id: "p-10", name: "Hello Dolly", version: "v1.7.2", status: "Inactive" },
];

const THEMES = [
  {
    id: "t-1",
    name: "Astra Child",
    version: "v1.0.0",
    description: "Custom child theme modifications",
    status: "Child",
    iconBg: "bg-[#F3EEFF]",
  },
  {
    id: "t-2",
    name: "Astra",
    version: "v4.7.1",
    description: "Fast, lightweight & customizable",
    status: "Active",
    iconBg: "bg-[#EDFCF2]",
  },
  {
    id: "t-3",
    name: "Twenty Twenty-Five",
    version: "v4.7.1",
    description: "Default WordPress block theme",
    status: "Inactive",
    iconBg: "bg-[#F1F5F9]",
  },
  {
    id: "t-4",
    name: "Twenty Twenty-Four",
    version: "v4.7.1",
    description: "Default WordPress block theme",
    status: "Inactive",
    iconBg: "bg-[#F1F5F9]",
  },
  {
    id: "t-5",
    name: "Twenty Twenty-Three",
    version: "v4.7.1",
    description: "Default WordPress block theme",
    status: "Inactive",
    iconBg: "bg-[#F1F5F9]",
  },
  {
    id: "t-6",
    name: "Twenty Twenty-Three",
    version: "v4.7.1",
    description: "Default WordPress block theme",
    status: "Inactive",
    iconBg: "bg-[#F1F5F9]",
  },
  {
    id: "t-7",
    name: "Twenty Twenty-Two",
    version: "v4.7.1",
    description: "Default WordPress block theme",
    status: "Inactive",
    iconBg: "bg-[#F1F5F9]",
  },
];

const STATUS_BADGE = {
  Active: "bg-[#EDFCF2] text-[#15803D]",
  Child: "bg-[#F3EEFF] text-[#7C3AED]",
  Inactive: "bg-[#F1F5F9] text-[#64748B]",
};

export default function PluginsThemesTab({ searchQuery = "" }) {
  const query = searchQuery.trim().toLowerCase();
  const filteredPlugins = query
    ? PLUGINS.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.status.toLowerCase().includes(query),
      )
    : PLUGINS;

  const filteredThemes = query
    ? THEMES.filter(
        (t) =>
          t.name.toLowerCase().includes(query) ||
          t.status.toLowerCase().includes(query),
      )
    : THEMES;

  return (
    <div className="mx-auto grid w-full max-w-[1136px] grid-cols-1 gap-5 xl:grid-cols-[1fr_446px]">
      {/* Left: Plugins Table Card */}
      <section className="flex min-w-0 flex-col overflow-hidden rounded-[12px] border border-[#E5EAF2] bg-white shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
        <div className="flex flex-wrap items-center gap-2.5 px-5 py-4">
          <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#1A2030]">
            Plugins
          </h2>
          <span className="inline-flex items-center rounded-[5px] bg-[#EDFCF2] px-2 py-0.5 text-[10px] font-semibold text-[#15803D]">
            8 Active
          </span>
          <span className="inline-flex items-center rounded-[5px] bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-semibold text-[#64748B]">
            2 Inactive
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-y border-[#F1F5F9] bg-[#F8F9FC]">
                <th className="px-5 py-2.5 text-[11px] font-semibold text-[#64748B]">
                  Plugin Name
                </th>
                <th className="px-5 py-2.5 text-[11px] font-semibold text-[#64748B]">
                  Version
                </th>
                <th className="px-5 py-2.5 text-[11px] font-semibold text-[#64748B]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {filteredPlugins.map((plugin) => (
                <tr key={plugin.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-[#F0EEFD] text-[#1A2030]">
                        <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </span>
                      <span className="text-[12px] font-semibold text-[#1A2030]">
                        {plugin.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-[11px] text-[#94A3B8]">
                    {plugin.version}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex min-w-[56px] items-center justify-center rounded-[5px] px-2 py-0.5 text-[10px] font-semibold ${STATUS_BADGE[plugin.status]}`}
                    >
                      {plugin.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredPlugins.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    className="px-5 py-8 text-center text-[12px] text-[#94A3B8]"
                  >
                    No plugins match &ldquo;{searchQuery}&rdquo;.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Right: Themes Card (Figma Frame 344: inner 406px fixed, gap 12.33px) */}
      <section className="flex min-w-0 flex-col rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <h2 className="text-[15px] font-bold tracking-[-0.01em] text-[#1A2030]">
            Themes
          </h2>
          <span className="inline-flex items-center rounded-[5px] bg-[#EDFCF2] px-2 py-0.5 text-[10px] font-semibold text-[#15803D]">
            1 Active
          </span>
          <span className="inline-flex items-center rounded-[5px] bg-[#F3EEFF] px-2 py-0.5 text-[10px] font-semibold text-[#7C3AED]">
            1 Child
          </span>
          <span className="inline-flex items-center rounded-[5px] bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-semibold text-[#64748B]">
            5 Inactive
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {filteredThemes.map((theme) => (
            <div
              key={theme.id}
              className="flex items-start justify-between gap-3 rounded-[10px] border border-[#E5EAF2] bg-white p-3.5 transition-colors hover:border-[#CBD5E1]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] text-[#1A2030] ${theme.iconBg}`}
                >
                  <Sun className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-[13px] font-bold text-[#1A2030]">
                      {theme.name}
                    </span>
                    <span className="text-[10px] text-[#94A3B8]">
                      {theme.version}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-[#64748B]">
                    {theme.description}
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex shrink-0 items-center rounded-[5px] px-2.5 py-0.5 text-[10px] font-semibold ${STATUS_BADGE[theme.status]}`}
              >
                {theme.status}
              </span>
            </div>
          ))}

          {filteredThemes.length === 0 && (
            <p className="py-8 text-center text-[12px] text-[#94A3B8]">
              No themes match &ldquo;{searchQuery}&rdquo;.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
