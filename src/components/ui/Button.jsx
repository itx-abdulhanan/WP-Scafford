// src/components/ui/Button.jsx
const VARIANT_CLASSES = {
  primary:
    "bg-[#3B6EF5] text-white hover:bg-[#2F5FE0] active:bg-[#2854CC] border border-transparent shadow-[0_1px_2px_rgba(59,110,245,0.2)]",
  outline:
    "bg-white text-[#1A2030] border border-[#D1D9E5] hover:bg-[#F8F9FC]",
};

export default function Button({
  children,
  type = "button",
  variant = "primary",
  fullWidth = false,
  disabled = false,
  onClick,
  className = "",
  ...rest
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={[
        "inline-flex h-[42px] items-center justify-center gap-2 rounded-[8px] px-4 text-[13px] font-semibold transition-colors",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6EF5]/40 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-60",
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </button>
  );
}
