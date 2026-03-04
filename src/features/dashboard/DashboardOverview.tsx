import { useMemo } from "react";
import { useFinanceSelector } from "../../hooks/useFinance";
import {
  getTotalIncome,
  getTotalExpenses,
  getNetBalance,
  getCurrentMonthSpend,
  getBudgetMetrics
} from "../../utils/selectors";
import { formatCurrency } from "../../utils/format";
import { StatsGrid } from "./StatsGrid";
import { Card } from "../../components/ui/Card";
import { AlertsBanner } from "./AlertsBanner";
import { BudgetSummary } from "./BudgetSummary";

export function DashboardOverview() {
  const transactions = useFinanceSelector((s) => s.transactions);
  const budgetMetrics = useFinanceSelector(getBudgetMetrics);

  const stats = useMemo(() => {
    const income = getTotalIncome(transactions);
    const expenses = getTotalExpenses(transactions);
    const net = getNetBalance(transactions);
    const currentMonthSpend = getCurrentMonthSpend(transactions);
    return [
      {
        id: "net",
        label: "Net balance",
        value: formatCurrency(net),
        tone: net >= 0 ? "positive" : "negative",
        sublabel: "All-time income minus expenses"
      },
      {
        id: "income",
        label: "Total income",
        value: formatCurrency(income),
        tone: "positive" as const
      },
      {
        id: "expenses",
        label: "Total expenses",
        value: formatCurrency(expenses),
        tone: "negative" as const
      },
      {
        id: "current-month",
        label: "Current month spend",
        value: formatCurrency(currentMonthSpend),
        tone: "negative" as const
      }
    ];
  }, [transactions]);

  return (
    <div className="space-y-4">
      <AlertsBanner />
      <StatsGrid stats={stats} />
      <Card className="mt-2">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              Budget utilization
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Track how much of your monthly budget is already committed.
            </p>
          </div>
          {budgetMetrics.budget != null && (
            <p className="text-xs font-medium text-slate-500 dark:text-slate-300">
              Budget:{" "}
              <span className="text-slate-900 dark:text-slate-50">
                {formatCurrency(budgetMetrics.budget)}
              </span>
            </p>
          )}
        </div>
        <div className="mt-4">
          <BudgetSummary />
        </div>
      </Card>
    </div>
  );
}

