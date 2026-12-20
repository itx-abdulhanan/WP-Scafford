// src/components/ui/Badge.jsx
import { Check, AlertCircle } from "lucide-react";

const BADGE_VARIANTS = {
  neutral: "bg-slate-100 text-slate-600",
  primary: "bg-[#3B6EF5]/10 text-[#3B6EF5]",
  success: "bg-[#F0FDF4] text-[#15803D]",
  warning: "bg-[#FFFBEB] text-[#B45309]",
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
  error: {
    wrapper: "border-red-200 bg-red-50 text-red-700",
    role: "alert",
  },
  success: {
    wrapper: "border-[#86EFAC] bg-[#F0FDF4] text-[#15803D]",
    role: "status",
  },
};

export function Alert({ variant = "error", children, className = "" }) {
  if (!children) return null;
  const { wrapper, role } = ALERT_VARIANTS[variant] || ALERT_VARIANTS.error;

  return (
    <div
      role={role}
      className={`flex items-center gap-2 rounded-[8px] border px-3.5 py-2.5 text-[12px] font-medium ${wrapper} ${className}`}
    >
      {variant === "success" ? (
        <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
      ) : (
        <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
      )}
      <span className="min-w-0 break-words">{children}</span>
    </div>
  );
}
