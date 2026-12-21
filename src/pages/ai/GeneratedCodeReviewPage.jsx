// src/pages/ai/GeneratedCodeReviewPage.jsx
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";

const VALIDATION_CHECKS = [
  { id: "syntax", title: "PHP Syntax Check", status: "Passed" },
  { id: "wp-fn", title: "WP Function Verification", status: "Passed" },
  { id: "security", title: "Security Pattern Scan", status: "Passed" },
  { id: "standards", title: "WP Coding Standards", status: "Passed" },
];

const GENERATED_CODE_LINES = [
  "<?php",
  "/**",
  " * Plugin Name: Real Estate Listings",
  " * Plugin URI: https://starter-blog.com",
  " * Description: Custom post type for property listings with taxonomies",
  " * Version: 1.0.0",
  " * Author: WP-Scaffold AI",
  " */",
  "",
  "if (!defined('ABSPATH')) exit;",
  "",
  "function rel_register_post_type() {",
  "    $args = array(",
  "        'labels' => array(",
  "            'name' => 'Properties',",
  "            'singular_name' => 'Property',",
  "        ),",
  "        'public' => true,",
  "        'has_archive' => true,",
  "        'supports' => array('title', 'editor', 'thumbnail'),",
  "        'menu_icon' => 'dashicons-building',",
  "    );",
  "    register_post_type('property', $args);",
  "}",
  "add_action('init', 'rel_register_post_type');",
];

export default function GeneratedCodeReviewPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const passedPrompt = location.state?.prompt;

  const [copied, setCopied] = useState(false);

  const originalPrompt =
    passedPrompt?.fullPrompt ||
    "Create a real estate listing system with custom post types and taxonomies";
  const targetSite = passedPrompt?.site || "starter-blog.com";
  const codeType = passedPrompt?.codeType || "Plugin";
  const generatedTime =
    passedPrompt?.submitted || "Jun 15, 10:30 AM (18s)";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(GENERATED_CODE_LINES.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <DashboardLayout title="Code Review">
      <div className="mx-auto w-full max-w-[1136px] space-y-5">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[16px] font-bold tracking-[-0.01em] text-[#1A2030]">
            Generated Code Review
          </h2>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate("/deployments/D-142")}
              className="inline-flex h-[34px] items-center justify-center rounded-[6px] bg-[#3B6EF5] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#2F5FE0]"
            >
              Approve &amp; Deploy
            </button>
            <button
              type="button"
              onClick={() => navigate("/ai-prompts")}
              className="inline-flex h-[34px] items-center justify-center rounded-[6px] border border-[#FCA5A5] bg-white px-4 text-[12px] font-semibold text-[#DC2626] transition-colors hover:bg-[#FEF2F2]"
            >
              Discard Code
            </button>
          </div>
        </div>

        {/* Prompt Metadata Card */}
        <section className="rounded-[12px] border border-[#E5EAF2] bg-white px-5 py-4 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
          <div className="flex flex-wrap items-baseline gap-2 text-[12px]">
            <span className="text-[#94A3B8]">Original Prompt:</span>
            <span className="font-semibold text-[#1A2030]">
              &ldquo;{originalPrompt}&rdquo;
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-8 gap-y-2 text-[11.5px]">
            <div className="flex items-center gap-2">
              <span className="text-[#94A3B8]">Target Site:</span>
              <span className="flex items-center gap-1.5 font-semibold text-[#1A2030]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#16A34A]"
                  aria-hidden="true"
                />
                {targetSite}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[#94A3B8]">Code Type:</span>
              <span className="inline-flex items-center rounded-[5px] bg-[#F3EEFF] px-2.5 py-0.5 text-[10px] font-semibold text-[#7C3AED]">
                {codeType}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[#94A3B8]">Generated:</span>
              <span className="text-[#64748B]">{generatedTime}</span>
            </div>
          </div>
        </section>

        {/* Validation Results Card */}
        <section className="rounded-[12px] border border-[#E5EAF2] bg-white p-5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
          <h3 className="text-[13px] font-bold text-[#1A2030]">
            Validation Results
          </h3>

          <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
            {VALIDATION_CHECKS.map((check) => (
              <div
                key={check.id}
                className="flex items-center gap-3 rounded-[8px] border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-3"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#16A34A] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-semibold text-[#1A2030]">
                    {check.title}
                  </p>
                  <p className="text-[10.5px] font-medium text-[#16A34A]">
                    {check.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Code Viewer Card */}
        <section className="overflow-hidden rounded-[12px] bg-[#1E2433] shadow-[0_1px_8px_rgba(0,0,0,0.08)]">
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-3.5">
            <div className="flex items-center gap-6">
              <span className="text-[12px] font-semibold text-white">
                real-estate-listings.php
              </span>
              <span className="text-[11px] text-[#94A3B8]">PHP · Plugin</span>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-[26px] items-center justify-center rounded-[5px] bg-[#333B4E] px-3 text-[10px] font-medium text-white transition-colors hover:bg-[#3F485F]"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

          <div className="overflow-x-auto px-5 py-4 font-mono text-[11.5px] leading-[1.65] text-[#E2E8F0]">
            {GENERATED_CODE_LINES.map((line, index) => (
              <div key={index} className="flex gap-5 whitespace-pre">
                <span className="w-5 shrink-0 select-none text-right text-[#64748B]">
                  {index + 1}
                </span>
                <span>{line}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
