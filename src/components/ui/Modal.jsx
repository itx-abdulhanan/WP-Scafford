// src/components/ui/Modal.jsx
import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  maxWidth = "max-w-[560px]",
  children,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? "modal-title" : undefined}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      {/* Figma Modal/bg: w 560px, radius 16px, #FFFFFF, shadow 0 12px 48px rgba(0,0,0,0.15) */}
      <div
        className={`relative w-full ${maxWidth} rounded-[16px] bg-white px-6 pb-7 pt-8 shadow-[0_12px_48px_rgba(0,0,0,0.15)] sm:px-9`}
      >
        {/* Header (Figma Group 221: left 36px, top 32px) */}
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            {title && (
              <h2
                id="modal-title"
                className="text-[18px] font-bold leading-tight tracking-[-0.02em] text-[#1A2030]"
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-1 text-[12px] leading-snug text-[#64748B]">
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#475569] transition-colors hover:bg-[#F5F7FA] hover:text-[#1A2030] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6EF5]/40"
          >
            <X className="h-4 w-4" strokeWidth={2.2} />
          </button>
        </div>

        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}
