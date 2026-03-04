import { useFinanceSelector } from "../../hooks/useFinance";
import { getBudgetMetrics } from "../../utils/selectors";
import { formatCurrency, formatPercentage } from "../../utils/format";
import { ProgressBar } from "../../components/ui/ProgressBar";

export function BudgetSummary() {
  const metrics = useFinanceSelector(getBudgetMetrics);

  if (metrics.budget == null) {
    return (
      <p className="text-xs text-slate-500 dark:text-slate-400">
        No monthly budget set yet. Set a budget to start tracking utilization.
      </p>
    );
  }

  const utilization = metrics.utilizationPercent ?? 0;

  return (
    <div className="space-y-2 text-xs">
      <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
        <span>Budget</span>
        <span className="font-medium text-slate-800 dark:text-slate-100">
          {formatCurrency(metrics.budget)}
        </span>
      </div>
      <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
        <span>Spent this month</span>
        <span className="font-medium text-slate-800 dark:text-slate-100">
          {formatCurrency(metrics.spentThisMonth)}
        </span>
      </div>
      <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
        <span>Remaining</span>
        <span className="font-medium text-slate-800 dark:text-slate-100">
          {metrics.remaining != null
            ? formatCurrency(metrics.remaining)
            : "—"}
        </span>
      </div>
      <div className="mt-2">
        <ProgressBar value={utilization} />
        <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
          {formatPercentage(utilization)} of your monthly budget used
        </p>
      </div>
    </div>
  );
}

