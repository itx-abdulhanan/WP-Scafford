// src/components/ui/Tabs.jsx
export default function Tabs({ tabs = [], activeTab, onChange, className = "" }) {
  return (
    <div
      role="tablist"
      className={`flex items-center gap-6 overflow-x-auto border-b border-[#E5EAF2] bg-white px-4 sm:px-6 lg:px-8 ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange?.(tab.id)}
            className={[
              "relative shrink-0 whitespace-nowrap py-3 text-[12px] transition-colors focus:outline-none focus-visible:text-[#3B6EF5]",
              isActive
                ? "font-semibold text-[#3B6EF5]"
                : "font-medium text-[#64748B] hover:text-[#1A2030]",
            ].join(" ")}
          >
            {tab.label}
            {isActive && (
              <span
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-t-full bg-[#3B6EF5]"
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
