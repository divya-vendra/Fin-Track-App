import { useState } from "react";
import type { ReactNode } from "react";
import { useFinanceSelector } from "../hooks/useFinance";
import { getNetBalance } from "../utils/selectors";
import { formatCurrency } from "../utils/format";
import { useDarkMode } from "../hooks/useDarkMode";
import type { AppSection } from "../App";
import { Toggle } from "../components/ui/Toggle";

const TABS: { id: AppSection; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "transactions", label: "Transactions" },
  { id: "charts", label: "Charts" }
];

export interface AppShellProps {
  dashboardSlot: ReactNode;
  transactionsSlot: ReactNode;
  chartsSlot: ReactNode;
}

export function AppShell({
  dashboardSlot,
  transactionsSlot,
  chartsSlot
}: AppShellProps) {
  const [activeSection, setActiveSection] = useState<AppSection>("dashboard");
  const [theme, setTheme] = useDarkMode();
  const netBalance = useFinanceSelector((s) => getNetBalance(s.transactions));

  const isPositive = netBalance >= 0;

  const renderActiveSection = () => {
    switch (activeSection) {
      case "transactions":
        return transactionsSlot;
      case "charts":
        return chartsSlot;
      case "dashboard":
      default:
        return dashboardSlot;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-slate-50/80 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-tr from-primary-600 via-primary-500 to-sky-400 text-sm font-semibold text-white shadow-card">
              FT
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight">
                FinTrack
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Personal finance dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-[11px] uppercase tracking-wide text-slate-400">
                Net balance
              </p>
              <p
                className={`text-sm font-semibold ${
                  isPositive ? "text-emerald-500" : "text-red-500"
                }`}
              >
                {formatCurrency(netBalance)}
              </p>
            </div>
            <Toggle
              ariaLabel="Toggle dark mode"
              checked={theme === "dark"}
              onChange={(checked) => setTheme(checked ? "dark" : "light")}
            />
          </div>
        </div>

        <div className="mx-auto mt-3 hidden max-w-6xl items-center gap-2 rounded-full bg-slate-100 p-1 text-xs font-medium text-slate-600 dark:bg-slate-900 dark:text-slate-300 md:flex">
          {TABS.map((tab) => {
            const isActive = tab.id === activeSection;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSection(tab.id)}
                className={`flex-1 rounded-full px-3 py-1.5 transition-colors fintrack-focus ${
                  isActive
                    ? "bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-slate-50"
                    : "text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-5">
        {renderActiveSection()}
      </main>

      <nav className="sticky bottom-0 z-20 border-t border-slate-200 bg-slate-50/95 px-4 py-2 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-2">
          {TABS.map((tab) => {
            const isActive = tab.id === activeSection;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSection(tab.id)}
                className={`flex-1 rounded-full px-3 py-2 text-xs font-medium transition-colors fintrack-focus ${
                  isActive
                    ? "bg-primary-600 text-white shadow-sm"
                    : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
