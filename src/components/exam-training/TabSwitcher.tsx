"use client";

type TabOption = {
  id: string;
  label: string;
};

type TabSwitcherProps = {
  tabs: TabOption[];
  activeId: string;
  onChange: (id: string) => void;
  panelId: string;
};

export function TabSwitcher({
  tabs,
  activeId,
  onChange,
  panelId,
}: TabSwitcherProps) {
  return (
    <div
      role="tablist"
      aria-label="Training categories"
      className="-mx-4 flex gap-2 overflow-x-auto border-b border-line px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={panelId}
            id={`training-tab-${tab.id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={`relative shrink-0 rounded-[6px] px-3 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:px-4 sm:py-2.5 ${
              isActive
                ? "bg-black text-white"
                : "bg-transparent text-ink/70 hover:text-ink"
            }`}
          >
            {tab.label}
            {isActive ? (
              <span
                aria-hidden
                className="absolute inset-x-3 -bottom-[5px] h-0.5 bg-gold-gradient"
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
