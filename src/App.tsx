import { AppShell } from "./app/AppShell";
import { DashboardOverview } from "./features/dashboard/DashboardOverview";
import { TransactionsSection } from "./features/transactions/TransactionsSection";
import { ChartsSection } from "./features/charts/ChartsSection";
import { BudgetCard } from "./features/budget/BudgetCard";

export type AppSection = "dashboard" | "transactions" | "charts";

export default function App() {
  return (
    <AppShell
      dashboardSlot={
        <>
          <DashboardOverview />
          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,2fr),minmax(0,1.2fr)]">
            <TransactionsSection />
            <div className="space-y-6">
              <BudgetCard />
              <ChartsSection />
            </div>
          </div>
        </>
      }
      transactionsSlot={<TransactionsSection />}
      chartsSlot={<ChartsSection />}
    />
  );
}
