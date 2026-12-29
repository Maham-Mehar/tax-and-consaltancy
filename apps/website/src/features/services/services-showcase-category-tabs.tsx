"use client";

import { useId, type ReactNode } from "react";
import Link from "next/link";
import { SERVICES_PAGE_COPY } from "./services-page-content";

type TabId = (typeof SERVICES_PAGE_COPY.madeClear.tabs)[number]["id"];

function TabIcon({ id }: { id: TabId }) {
  const icon = "h-4 w-4 shrink-0 sm:h-[1.125rem] sm:w-[1.125rem] lg:h-5 lg:w-5";
  const stroke = "currentColor";

  const icons: Record<TabId, ReactNode> = {
    tax: (
      <svg className={icon} viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="5" y="3" width="14" height="18" rx="2" stroke={stroke} strokeWidth="1.65" />
        <path d="M8 8h8M8 12h6M9 16h4" stroke={stroke} strokeWidth="1.65" strokeLinecap="round" />
        <path d="M9 6V4.5M15 6V4.5" stroke={stroke} strokeWidth="1.65" strokeLinecap="round" />
      </svg>
    ),
    ntn: (
      <svg className={icon} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3.5 5 6.5v5.8c0 3.9 3 7.5 7 8.2 4-.7 7-4.3 7-8.2V6.5l-7-3Z"
          stroke={stroke}
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path d="m9.2 12.2 1.8 1.8 3.8-4" stroke={stroke} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    books: (
      <svg className={icon} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M5 19V5" stroke={stroke} strokeWidth="1.65" strokeLinecap="round" />
        <path d="M5 19h14" stroke={stroke} strokeWidth="1.65" strokeLinecap="round" />
        <path d="M8 16V9M12 16V7M16 16v-5" stroke={stroke} strokeWidth="1.65" strokeLinecap="round" />
      </svg>
    ),
    "sales-tax": (
      <svg className={icon} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3v18M7.5 8.5 12 6l4.5 2.5M7.5 15.5 12 18l4.5-2.5"
          stroke={stroke}
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    business: (
      <svg className={icon} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 20h16M7 20V10l5-3.5L17 10v10"
          stroke={stroke}
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M10 20v-4h4v4" stroke={stroke} strokeWidth="1.65" strokeLinejoin="round" />
        <path d="M10 12h4" stroke={stroke} strokeWidth="1.65" strokeLinecap="round" />
      </svg>
    ),
    consultancy: (
      <svg className={icon} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M5 18v-5a7 7 0 1 1 14 0v5"
          stroke={stroke}
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path d="M9 18h6" stroke={stroke} strokeWidth="1.65" strokeLinecap="round" />
      </svg>
    ),
  };

  return icons[id];
}

type ServicesShowcaseCategoryTabsProps = {
  className?: string;
  activeId: TabId;
  onActiveIdChange: (id: TabId) => void;
  tabListId?: string;
};

export function ServicesShowcaseCategoryTabs({
  className = "",
  activeId,
  onActiveIdChange,
  tabListId: tabListIdProp,
}: ServicesShowcaseCategoryTabsProps) {
  const { madeClear } = SERVICES_PAGE_COPY;
  const generatedTabListId = useId();
  const tabListId = tabListIdProp ?? generatedTabListId;

  return (
    <div className={className}>
      <span id="services-catalog" className="sr-only">
        {madeClear.srTitle}
      </span>
      <div
        role="tablist"
        aria-label={madeClear.tabListLabel}
        id={tabListId}
        className="flex flex-nowrap items-stretch justify-center gap-0 overflow-x-auto rounded-xl border border-[#b8d4ef]/90 bg-white p-[3px] [-ms-overflow-style:none] [scrollbar-width:none] sm:p-[5px] [&::-webkit-scrollbar]:hidden"
      >
        {madeClear.tabs.map((tab) => {
          const active = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${tabListId}-${tab.id}`}
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              onClick={() => onActiveIdChange(tab.id)}
              className={
                active
                  ? "flex shrink-0 items-center justify-center gap-px rounded-lg bg-[#001732] px-2 py-[7px] text-[12px] font-semibold leading-tight text-white sm:px-3 sm:py-[9px] sm:text-[13.5px] lg:px-3.5 lg:py-[9px] lg:text-[14px] xl:flex-1"
                  : "flex shrink-0 items-center justify-center gap-px rounded-lg px-2 py-[7px] text-[12px] font-semibold leading-tight text-[#001732] transition hover:bg-white/40 hover:text-[#0a2a4d] sm:px-2.5 sm:py-[9px] sm:text-[13.5px] lg:text-[14px] xl:flex-1"
              }
            >
              <TabIcon id={tab.id} />
              <span className="whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </div>
      {madeClear.tabs.map((tab) => (
        <Link
          key={`${tab.id}-sr`}
          href={tab.href}
          className="sr-only"
          tabIndex={-1}
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}