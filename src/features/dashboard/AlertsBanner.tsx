import { useFinanceSelector } from "../../hooks/useFinance";
import { getBudgetMetrics } from "../../utils/selectors";
import { Alert } from "../../components/ui/Alert";
import { formatCurrency } from "../../utils/format";

export function AlertsBanner() {
  const metrics = useFinanceSelector(getBudgetMetrics);

  if (metrics.budget == null || metrics.utilizationPercent == null) {
    return null;
  }

  if (metrics.spentThisMonth <= metrics.budget) {
    if (metrics.utilizationPercent < 70) return null;
    if (metrics.utilizationPercent < 90) {
      return (
        <Alert variant="warning" className="mb-4">
          You have used{" "}
          <span className="font-semibold">
            {metrics.utilizationPercent.toFixed(0)}%
          </span>{" "}
          of your monthly budget. Keep an eye on your spending.
        </Alert>
      );
    }
    return (
      <Alert variant="warning" className="mb-4">
        You are nearing your monthly budget limit. Only{" "}
        <span className="font-semibold">
          {formatCurrency(metrics.remaining ?? 0)}
        </span>{" "}
        remaining for this month.
      </Alert>
    );
  }

  return (
    <Alert variant="danger" className="mb-4">
      <span className="font-semibold">Budget exceeded.</span> You have spent{" "}
      <span className="font-semibold">
        {formatCurrency(metrics.spentThisMonth - (metrics.budget ?? 0))}
      </span>{" "}
      over your monthly budget.
    </Alert>
  );
}

