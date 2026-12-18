// src/components/layout/AuthLayout.jsx
const BRAND_NAME = "WP-Scaffold AI";

function LogoMark() {
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3B6EF5]">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 7l3 10 3-8 3 8 3-10" />
        <path d="M2 7h20" />
      </svg>
    </span>
  );
}

export default function AuthLayout({
  headline,
  subtitle,
  stats = [],
  features = [],
  children,
}) {
  return (
    <div className="grid min-h-screen w-full grid-cols-1 overflow-x-hidden bg-[#F5F6FA] lg:grid-cols-[520px_1fr]">
      {/* Left brand panel */}
      <aside className="flex min-w-0 flex-col justify-between bg-[#1A2030] px-6 py-8 text-white sm:px-10 lg:min-h-screen lg:px-16 lg:py-16">
        <div className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-[15px] font-semibold tracking-tight">
            {BRAND_NAME}
          </span>
        </div>

        <div className="my-10 lg:my-0">
          <h1 className="max-w-[360px] text-[28px] font-bold leading-tight tracking-tight sm:text-[32px]">
            {headline}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-[360px] text-[13px] leading-relaxed text-slate-400">
              {subtitle}
            </p>
          )}

          {stats.length > 0 && (
            <dl className="mt-8 grid max-w-[400px] grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.value} className="min-w-0">
                  <dt className="text-[22px] font-bold leading-none text-[#3B6EF5]">
                    {stat.value}
                  </dt>
                  <dd className="mt-1.5 text-[10px] leading-snug text-slate-400">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {features.length > 0 && (
            <ul className="mt-8 max-w-[400px] space-y-3">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-[12px] text-slate-300"
                >
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#3B6EF5]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="min-w-0">{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="hidden text-[11px] text-slate-400 lg:block">
          © 2026 WP-Scaffold AI. All rights reserved.
        </p>
      </aside>

      {/* Right panel (page supplies the card) */}
      <main className="flex min-w-0 items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
        {children}
      </main>

      {/* Mobile copyright */}
      <p className="bg-[#1A2030] px-6 py-4 text-center text-[11px] text-slate-400 lg:hidden">
        © 2026 WP-Scaffold AI. All rights reserved.
      </p>
    </div>
  );
}
