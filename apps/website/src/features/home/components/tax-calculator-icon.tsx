import { TAX_CALCULATORS } from "../data/homepage-content";

type CalculatorId = (typeof TAX_CALCULATORS)[number]["id"];

const common = "h-14 w-14 sm:h-16 sm:w-16";

export function TaxCalculatorIcon({ id }: { id: CalculatorId }) {
  switch (id) {
    case "income-tax":
      return (
        <svg className={common} viewBox="0 0 80 80" fill="none" aria-hidden>
          <rect x="10" y="16" width="30" height="38" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M16 26h18M16 34h18M16 42h12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <text x="17" y="24" fill="currentColor" fontSize="8" fontWeight="700" fontFamily="system-ui,sans-serif">
            %
          </text>
          <rect x="44" y="28" width="24" height="30" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M48 36h16M48 42h10M48 48h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "sales-tax":
      return (
        <svg className={common} viewBox="0 0 80 80" fill="none" aria-hidden>
          <path d="M12 18h32l6 8v34H12V18Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <text x="16" y="32" fill="currentColor" fontSize="9" fontWeight="700" fontFamily="system-ui,sans-serif">
            GST
          </text>
          <rect x="46" y="30" width="22" height="28" rx="2" stroke="currentColor" strokeWidth="2" />
          <circle cx="52" cy="58" r="5" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="62" cy="58" r="5" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case "withholding":
      return (
        <svg className={common} viewBox="0 0 80 80" fill="none" aria-hidden>
          <rect x="14" y="14" width="34" height="44" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M20 28h22M20 36h22M20 44h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <text x="20" y="26" fill="currentColor" fontSize="9" fontWeight="700" fontFamily="system-ui,sans-serif">
            %
          </text>
          <rect x="48" y="32" width="20" height="26" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M52 40h12M52 46h8M52 52h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "business-aop":
      return (
        <svg className={common} viewBox="0 0 80 80" fill="none" aria-hidden>
          <path d="M22 62V38l18-14 18 14v24" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <rect x="32" y="48" width="16" height="14" stroke="currentColor" strokeWidth="2" />
          <path d="M46 20h22l4 6v34H46V20Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <text x="50" y="36" fill="currentColor" fontSize="8" fontWeight="700" fontFamily="system-ui,sans-serif">
            TAX
          </text>
        </svg>
      );
    default:
      return null;
  }
}