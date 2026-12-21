// src/pages/ai/AiPromptInterfacePage.jsx
import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Check, Plus, Search } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";

const INITIAL_HISTORY = [
  {
    id: "pr-1",
    title: "Create real estate listing s...",
    fullPrompt:
      "Create a real estate listing system with custom post types and taxonomies",
    site: "starter-blog.com",
    status: "Completed",
    time: "Today, 10:30 AM",
    shortTime: "10:30 AM",
    duration: "18s",
    summary:
      "I'll create a Real Estate Listing plugin for you. Here's what I'm generating:",
    bullets: [
      'Custom Post Type: "property" with title, editor, thumbnail',
      "Taxonomies: property_type, location, price_range",
      "Meta Fields: price, bedrooms, bathrooms, area_sqft",
      "Archive template with grid layout",
    ],
    fileName: "PHP — real-estate-listings.php",
    codeLines: [
      "<?php",
      "/**",
      " * Plugin Name: Real Estate Listings",
      " * Description: Custom post type for property listings",
      " */",
      "function rel_register_post_type() {",
    ],
  },
  {
    id: "pr-2",
    title: "Add Meta Ads tracking code",
    fullPrompt: "Add Meta Ads pixel tracking code to header",
    site: "shop.client.com",
    status: "Completed",
    time: "Today, 9:15 AM",
    shortTime: "9:15 AM",
    duration: "11s",
    summary:
      "I've generated a lightweight Meta Pixel header injection snippet for your store:",
    bullets: [
      "Hooks into wp_head with priority 10",
      "Tracks PageView and WooCommerce Purchase events",
      "Escapes pixel ID using esc_js()",
      "Respects admin user exclusion setting",
    ],
    fileName: "PHP — meta-ads-pixel.php",
    codeLines: [
      "<?php",
      "/**",
      " * Snippet: Meta Ads Pixel Tracking",
      " * Description: Injects Meta Pixel into wp_head",
      " */",
      "add_action('wp_head', 'wp_scaffold_meta_pixel');",
    ],
  },
  {
    id: "pr-3",
    title: "Modify WPForms field labels",
    fullPrompt: "Modify WPForms field labels to Spanish",
    site: "portfolio.dev",
    status: "Completed",
    time: "Yesterday",
    shortTime: "Yesterday",
    duration: "9s",
    summary:
      "Here is the WPForms localization filter for Spanish field labels:",
    bullets: [
      "Filters wpforms_field_properties",
      "Maps Name, Email, Message labels to Spanish",
      "Preserves existing validation rules",
      "Compatible with WPForms Lite 1.8+",
    ],
    fileName: "PHP — wpforms-es-labels.php",
    codeLines: [
      "<?php",
      "/**",
      " * Snippet: WPForms Spanish Labels",
      " */",
      "add_filter('wpforms_field_properties', function($props) {",
      "  return $props;",
    ],
  },
  {
    id: "pr-4",
    title: "Create contact form plugin",
    fullPrompt: "Create contact form plugin with email validation",
    site: "starter-blog.com",
    status: "Completed",
    time: "Yesterday",
    shortTime: "Yesterday",
    duration: "14s",
    summary: "Generated a secure shortcode-based contact form plugin:",
    bullets: [
      "Shortcode [wp_scaffold_contact_form]",
      "Nonce CSRF protection & sanitize_email()",
      "AJAX submission handler",
      "Admin notification email via wp_mail()",
    ],
    fileName: "PHP — contact-form-plugin.php",
    codeLines: [
      "<?php",
      "/**",
      " * Plugin Name: Contact Form Plugin",
      " */",
      "add_shortcode('wp_scaffold_contact_form', 'wscf_render');",
    ],
  },
  {
    id: "pr-5",
    title: "Fix header spacing issue",
    fullPrompt: "Fix header spacing issue in child theme",
    site: "wp-blog.org",
    status: "Completed",
    time: "Jun 12",
    shortTime: "Jun 12",
    duration: "7s",
    summary: "Prepared a child-theme CSS patch to normalize header padding:",
    bullets: [
      "Adjusts .site-header padding on desktop & mobile",
      "Fixes sticky nav overlap with admin bar",
      "Zero layout shift on viewport resize",
      "Scoped safely to Astra Child theme",
    ],
    fileName: "CSS — child-header-fix.css",
    codeLines: [
      "/* Child Theme Header Spacing Fix */",
      ".site-header {",
      "  padding: 16px 24px;",
      "  align-items: center;",
      "}",
    ],
  },
  {
    id: "pr-6",
    title: "Add custom post type for tea...",
    fullPrompt: "Add custom post type for team members page",
    site: "agency-landing.io",
    status: "Completed",
    time: "Jun 11",
    shortTime: "Jun 11",
    duration: "15s",
    summary: "Generated a Team Members custom post type plugin:",
    bullets: [
      'Custom Post Type: "team_member"',
      "Supports title, editor, featured image",
      "Role & LinkedIn meta fields",
      "Gutenberg & REST API enabled",
    ],
    fileName: "PHP — team-members-cpt.php",
    codeLines: [
      "<?php",
      "/**",
      " * Plugin Name: Team Members CPT",
      " */",
      "function agency_register_team_cpt() {",
    ],
  },
  {
    id: "pr-7",
    title: "Inject Google Analytics code",
    fullPrompt: "Inject Google Analytics 4 tracking code",
    site: "news-portal.net",
    status: "Completed",
    time: "Jun 10",
    shortTime: "Jun 10",
    duration: "8s",
    summary: "Generated a GA4 gtag.js head snippet:",
    bullets: [
      "Outputs async gtag.js script in wp_head",
      "Skips logged-in editors and admins",
      "Uses wp_enqueue_script best practices",
    ],
    fileName: "PHP — ga4-tracking.php",
    codeLines: [
      "<?php",
      "/**",
      " * Snippet: GA4 Tracking",
      " */",
      "add_action('wp_head', 'np_inject_ga4_tag');",
    ],
  },
];

const TARGET_SITES = [
  "starter-blog.com",
  "shop.client.com",
  "portfolio.dev",
  "wp-blog.org",
  "agency-landing.io",
  "news-portal.net",
];

function AiAvatar() {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3B6EF5]">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 7h16" />
        <path d="M5.5 7l2.2 10L12 9.5l4.3 7.5L18.5 7" />
      </svg>
    </span>
  );
}

export default function AiPromptInterfacePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const passedPrompt = location.state?.prompt;

  const initialMatched = passedPrompt?.fullPrompt
    ? INITIAL_HISTORY.find(
      (p) =>
        p.fullPrompt.toLowerCase() === passedPrompt.fullPrompt.toLowerCase(),
    )
    : null;

  const [prompts, setPrompts] = useState(INITIAL_HISTORY);
  const [selectedId, setSelectedId] = useState(
    initialMatched?.id || INITIAL_HISTORY[0].id,
  );
  const [historySearch, setHistorySearch] = useState("");
  const [targetSite, setTargetSite] = useState(
    initialMatched?.site || passedPrompt?.site || "starter-blog.com",
  );
  const [promptInput, setPromptInput] = useState("");
  const [discardedIds, setDiscardedIds] = useState([]);

  const activePrompt =
    prompts.find((p) => p.id === selectedId) || prompts[0];

  const filteredHistory = useMemo(() => {
    const q = historySearch.trim().toLowerCase();
    if (!q) return prompts;
    return prompts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.fullPrompt.toLowerCase().includes(q) ||
        p.site.toLowerCase().includes(q),
    );
  }, [prompts, historySearch]);

  const handleSelectPrompt = (item) => {
    setSelectedId(item.id);
    setTargetSite(item.site);
  };

  const handleNewPrompt = () => {
    setPromptInput("");
  };

  const handleSendPrompt = (e) => {
    e.preventDefault();
    const text = promptInput.trim();
    if (!text) return;

    const newItem = {
      id: `pr-${Date.now()}`,
      title: text.length > 30 ? `${text.slice(0, 28)}...` : text,
      fullPrompt: text,
      site: targetSite,
      status: "Completed",
      time: "Just now",
      shortTime: "Just now",
      duration: "12s",
      summary: `I've generated a WordPress plugin implementation for "${text}":`,
      bullets: [
        "Follows WordPress Coding Standards & ABSPATH guard",
        "Sanitizes inputs and escapes outputs",
        "Ready for sandbox validation & one-click deploy",
      ],
      fileName: "PHP — custom-scaffold.php",
      codeLines: [
        "<?php",
        "/**",
        " * Plugin Name: WP-Scaffold Custom Feature",
        ` * Target Site: ${targetSite}`,
        " */",
        "if (!defined('ABSPATH')) exit;",
      ],
    };

    setPrompts((prev) => [newItem, ...prev]);
    setSelectedId(newItem.id);
    setPromptInput("");
  };

  const isDiscarded = discardedIds.includes(activePrompt.id);

  return (
    <DashboardLayout title="AI Prompt Interface">
      {/* Full-bleed split workspace inside main */}
      <div className="-mx-4 -my-6 flex min-h-[calc(100vh-64px)] flex-col sm:-mx-6 lg:-mx-8 lg:flex-row">
        {/* Left Prompt History Panel */}
        <aside className="flex w-full shrink-0 flex-col border-b border-[#E5EAF2] bg-white lg:w-[272px] lg:border-b-0 lg:border-r">
          <div className="p-4">
            <div className="flex items-center justify-between gap-2">
              <Link
                to="/ai-prompts"
                className="text-[13px] font-bold tracking-[-0.01em] text-[#1A2030] hover:text-[#3B6EF5]"
              >
                Prompt History
              </Link>
              <button
                type="button"
                onClick={handleNewPrompt}
                className="inline-flex h-[28px] items-center gap-1 rounded-[6px] bg-[#3B6EF5] px-2.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#2F5FE0]"
              >
                <Plus className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                <span>New</span>
              </button>
            </div>

            <div className="relative mt-3">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]"
                strokeWidth={2}
                aria-hidden="true"
              />
              <input
                type="search"
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                placeholder="Search prompts..."
                aria-label="Search prompts"
                className="h-[32px] w-full rounded-[8px] border border-[#D1D9E5] bg-[#F8F9FC] pl-8 pr-3 text-[11px] text-[#1A2030] outline-none placeholder:text-[#94A3B8] focus:border-[#3B6EF5] focus:bg-white"
              />
            </div>
          </div>

          <ul className="flex-1 divide-y divide-[#F1F5F9] overflow-y-auto px-2 pb-3">
            {filteredHistory.map((item) => {
              const isSelected = item.id === activePrompt.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectPrompt(item)}
                    className={`w-full rounded-[8px] px-3 py-2.5 text-left transition-colors ${isSelected
                        ? "bg-[#EFF6FF]"
                        : "hover:bg-[#F8FAFC]"
                      }`}
                  >
                    <p
                      className={`truncate text-[12px] font-semibold ${isSelected ? "text-[#3B6EF5]" : "text-[#1A2030]"
                        }`}
                    >
                      {item.title}
                    </p>
                    <p className="mt-0.5 truncate text-[10.5px] text-[#94A3B8]">
                      {item.site}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2 text-[10px]">
                      <span className="inline-flex items-center gap-1 font-medium text-[#16A34A]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#16A34A]"
                          aria-hidden="true"
                        />
                        {item.status}
                      </span>
                      <span className="text-[#94A3B8]">{item.time}</span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-[#E5EAF2] px-4 py-2.5 text-center">
            <Link
              to="/ai-prompts"
              className="text-[11px] font-medium text-[#3B6EF5] hover:underline"
            >
              View All Prompt History →
            </Link>
          </div>
        </aside>

        {/* Right Chat & Code Generation Workspace */}
        <div className="flex min-w-0 flex-1 flex-col bg-[#F8F9FC]">
          {/* Target Site & Status Sub-header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAF2] bg-white px-6 py-3">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-medium text-[#94A3B8]">
                Target Site:
              </span>
              <div className="relative flex items-center">
                <span
                  className="pointer-events-none absolute left-3 h-1.5 w-1.5 rounded-full bg-[#16A34A]"
                  aria-hidden="true"
                />
                <select
                  value={targetSite}
                  onChange={(e) => setTargetSite(e.target.value)}
                  aria-label="Target WordPress site"
                  className="h-[32px] rounded-[6px] border border-[#D1D9E5] bg-white pl-6 pr-7 text-[11.5px] font-medium text-[#1A2030] outline-none focus:border-[#3B6EF5]"
                >
                  {TARGET_SITES.map((site) => (
                    <option key={site} value={site}>
                      {site}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px]">
              <span className="text-[#94A3B8]">Status:</span>
              <span className="inline-flex items-center rounded-[5px] bg-[#EDFCF2] px-2.5 py-0.5 font-semibold text-[#15803D]">
                {activePrompt.status}
              </span>
            </div>
          </div>

          {/* Conversation Messages */}
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
            {/* User Prompt Bubble (right-aligned) */}
            <div className="flex items-start justify-end gap-3">
              <div className="max-w-[360px] rounded-[10px] bg-[#EDF0F7] px-4 py-3 text-[12px] leading-relaxed text-[#1A2030]">
                <p>{activePrompt.fullPrompt}</p>
                <p className="mt-1.5 text-right text-[10px] text-[#94A3B8]">
                  {activePrompt.shortTime}
                </p>
              </div>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3B6EF5] text-[11px] font-bold text-white">
                W
              </span>
            </div>

            {/* AI Summary Card (Figma Group 505: 600px × 173px) */}
            <div className="flex items-start gap-3">
              <AiAvatar />
              <div className="w-full max-w-[600px] rounded-[12px] border border-[#E5EAF2] bg-white p-4 shadow-[0_1px_6px_rgba(0,0,0,0.03)]">
                <p className="text-[12px] font-medium text-[#1A2030]">
                  {activePrompt.summary}
                </p>

                <ul className="mt-2 space-y-1 text-[11px] text-[#64748B]">
                  {activePrompt.bullets.map((bullet) => (
                    <li key={bullet}>• {bullet}</li>
                  ))}
                </ul>

                <div className="mt-3">
                  <span className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#EDFCF2] px-2.5 py-0.5 text-[10px] font-semibold text-[#15803D]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#16A34A]"
                      aria-hidden="true"
                    />
                    Code generated &amp; validated
                  </span>
                </div>

                <p className="mt-2 text-[10px] text-[#94A3B8]">
                  {activePrompt.shortTime} · Generation took{" "}
                  {activePrompt.duration}
                </p>
              </div>
            </div>

            {/* Generated Plugin Preview Card */}
            {!isDiscarded && (
              <div className="flex items-start gap-3">
                <AiAvatar />
                <div className="w-full max-w-[600px] rounded-[12px] border border-[#E5EAF2] bg-white p-4 shadow-[0_1px_6px_rgba(0,0,0,0.03)]">
                  <p className="text-[12px] font-bold text-[#1A2030]">
                    Generated Plugin Preview:
                  </p>

                  <div className="mt-2.5 overflow-hidden rounded-[8px] bg-[#1E2433]">
                    <div className="border-b border-white/[0.08] px-3.5 py-2 text-[10px] font-medium text-[#94A3B8]">
                      {activePrompt.fileName}
                    </div>
                    <div className="overflow-x-auto px-3.5 py-3 font-mono text-[11px] leading-[1.6] text-[#E2E8F0]">
                      {activePrompt.codeLines.map((line, idx) => (
                        <div key={idx} className="flex gap-4 whitespace-pre">
                          <span className="w-3 shrink-0 select-none text-right text-[#64748B]">
                            {idx + 1}
                          </span>
                          <span>{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Validation Passed Bar */}
                  <div className="mt-3 flex items-center gap-2 rounded-[6px] border border-[#86EFAC]/50 bg-[#EDFCF2] px-3 py-2 text-[10.5px] font-medium text-[#15803D]">
                    <Check
                      className="h-3.5 w-3.5 shrink-0"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>
                      Validation Passed — Syntax OK · WP Functions Verified ·
                      Security Scan Clean
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigate("/ai-prompts")}
                      className="inline-flex h-[34px] items-center justify-center rounded-[6px] bg-[#3B6EF5] px-4 text-[11.5px] font-semibold text-white transition-colors hover:bg-[#2F5FE0]"
                    >
                      Approve &amp; Deploy
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate("/ai-prompts/review", {
                          state: { prompt: activePrompt },
                        })
                      }
                      className="inline-flex h-[34px] items-center justify-center rounded-[6px] border border-[#D1D9E5] bg-white px-4 text-[11.5px] font-semibold text-[#1A2030] transition-colors hover:bg-[#F8F9FC]"
                    >
                      Full Review
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDiscardedIds((prev) => [...prev, activePrompt.id])
                      }
                      className="inline-flex h-[34px] items-center justify-center rounded-[6px] border border-[#FCA5A5] bg-white px-4 text-[11.5px] font-semibold text-[#DC2626] transition-colors hover:bg-[#FEF2F2]"
                    >
                      Discard
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Prompt Input Bar */}
          <form
            onSubmit={handleSendPrompt}
            className="flex items-center gap-3 border-t border-[#E5EAF2] bg-white px-6 py-3.5"
          >
            <input
              type="text"
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="Describe what you want to build or modify..."
              aria-label="Describe what you want to build or modify"
              className="h-[38px] flex-1 rounded-[8px] border border-[#D1D9E5] bg-[#F8F9FC] px-3.5 text-[12px] text-[#1A2030] outline-none transition-colors placeholder:text-[#94A3B8] focus:border-[#3B6EF5] focus:bg-white focus:ring-2 focus:ring-[#3B6EF5]/15"
            />
            <button
              type="submit"
              aria-label="Send prompt"
              className="inline-flex h-[38px] w-[42px] shrink-0 items-center justify-center rounded-[8px] bg-[#3B6EF5] text-white transition-colors hover:bg-[#2F5FE0]"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
