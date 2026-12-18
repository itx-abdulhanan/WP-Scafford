// src/components/ui/Badge.jsx
const BADGE_VARIANTS = {
  neutral: "bg-slate-100 text-slate-600",
  primary: "bg-[#3B6EF5]/10 text-[#3B6EF5]",
  success: "bg-green-50 text-green-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-red-50 text-red-700",
};

export default function Badge({
  variant = "neutral",
  children,
  className = "",
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}

const ALERT_VARIANTS = {
  error: { wrapper: "border-red-200 bg-red-50 text-red-700", role: "alert" },
  success: {
    wrapper: "border-green-200 bg-green-50 text-green-700",
    role: "status",
  },
};

export function Alert({ variant = "error", children, className = "" }) {
  if (!children) return null;
  const { wrapper, role } = ALERT_VARIANTS[variant] || ALERT_VARIANTS.error;

  return (
    <div
      role={role}
      className={`flex items-start gap-2 rounded-[16px] border px-3 py-2.5 text-[12px] ${wrapper} ${className}`}
    >
      <svg
        className="mt-0.5 h-3.5 w-3.5 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {variant === "success" ? (
          <path d="M5 13l4 4L19 7" />
        ) : (
          <>
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4M12 16h.01" />
          </>
        )}
      </svg>
      <span className="min-w-0 break-words">{children}</span>
    </div>
  );
}
