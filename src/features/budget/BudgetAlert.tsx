import { useFinanceSelector } from "../../hooks/useFinance";
import { getBudgetMetrics } from "../../utils/selectors";
import { Alert } from "../../components/ui/Alert";
import { formatCurrency } from "../../utils/format";

export function BudgetAlert() {
  const metrics = useFinanceSelector(getBudgetMetrics);

  if (metrics.budget == null || metrics.utilizationPercent == null) {
    return null;
  }

  if (metrics.spentThisMonth <= metrics.budget) {
    if (metrics.utilizationPercent < 70) return null;
    if (metrics.utilizationPercent < 90) {
      return (
        <Alert variant="warning">
          You are using your budget steadily.{" "}
          <span className="font-semibold">
            {metrics.utilizationPercent.toFixed(0)}%
          </span>{" "}
          used so far.
        </Alert>
      );
    }
    return (
      <Alert variant="warning">
        You are close to reaching your budget. Only{" "}
        <span className="font-semibold">
          {formatCurrency(metrics.remaining ?? 0)}
        </span>{" "}
        remaining.
      </Alert>
    );
  }

  return (
    <Alert variant="danger">
      You have exceeded your monthly budget by{" "}
      <span className="font-semibold">
        {formatCurrency(metrics.spentThisMonth - (metrics.budget ?? 0))}
      </span>
      .
    </Alert>
  );
}

