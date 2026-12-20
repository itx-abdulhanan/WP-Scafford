// src/components/layout/AuthLayout.jsx
const BRAND_NAME = "WP-Scaffold AI";

function LogoMark() {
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

export default function AuthLayout({
  headline,
  subtitle,
  stats = [],
  features = [],
  children,
}) {
  return (
    <div className="grid min-h-screen w-full grid-cols-1 overflow-x-hidden bg-[#F8F9FC] lg:grid-cols-[520px_1fr]">
      {/* Left dark brand panel */}
      <aside className="flex min-w-0 flex-col justify-between bg-[#181E2C] px-6 py-8 text-white sm:px-10 lg:min-h-screen lg:px-[60px] lg:py-[52px]">
        <div className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-[15px] font-bold tracking-[-0.01em] text-white">
            {BRAND_NAME}
          </span>
        </div>

        <div className="my-12 lg:my-0">
          <h1 className="max-w-[380px] text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[32px]">
            {headline}
          </h1>

          {subtitle && (
            <p className="mt-4 max-w-[330px] text-[13px] leading-[1.6] text-[#94A3B8]">
              {subtitle}
            </p>
          )}

          {stats.length > 0 && (
            <dl className="mt-10 grid max-w-[390px] grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.value} className="min-w-0">
                  <dt className="text-[24px] font-bold leading-none tracking-[-0.02em] text-[#3B6EF5]">
                    {stat.value}
                  </dt>
                  <dd className="mt-2 text-[11px] leading-[1.4] text-[#94A3B8]">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {features.length > 0 && (
            <ul className="mt-9 max-w-[380px] space-y-3">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2.5 text-[12px] text-[#94A3B8]"
                >
                  <span
                    className="inline-block shrink-0 text-[8px] leading-none text-[#64748B]"
                    aria-hidden="true"
                  >
                    ◆
                  </span>
                  <span className="min-w-0">{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="hidden text-[11px] text-[#64748B] lg:block">
          © 2026 WP-Scaffold AI. All rights reserved.
        </p>
      </aside>

      {/* Right form panel */}
      <main className="flex min-w-0 items-center justify-center bg-[#F8F9FC] px-4 py-10 sm:px-6 lg:px-10">
        {children}
      </main>

      {/* Mobile copyright */}
      <p className="bg-[#181E2C] px-6 py-4 text-center text-[11px] text-[#64748B] lg:hidden">
        © 2026 WP-Scaffold AI. All rights reserved.
      </p>
    </div>
  );
}
