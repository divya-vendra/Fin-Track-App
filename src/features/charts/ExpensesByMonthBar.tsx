import { useMemo } from "react";
import { Bar } from "react-chartjs-2";
import { useFinanceSelector } from "../../hooks/useFinance";
import { getMonthlySeries } from "../../utils/selectors";
import { Card } from "../../components/ui/Card";
import { baseChartOptions } from "./chartConfig";

export function ExpensesByMonthBar() {
  const transactions = useFinanceSelector((s) => s.transactions);

  const { data, labels } = useMemo(() => {
    const series = getMonthlySeries(transactions);
    return {
      labels: series.map((p) => p.label),
      data: series.map((p) => p.expense)
    };
  }, [transactions]);

  const hasData = data.some((v) => v > 0);

  return (
    <Card className="h-64">
      <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-50">
        Monthly expenses
      </h3>
      {!hasData ? (
        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
          Add some expense transactions to see monthly spending.
        </p>
      ) : (
        <div className="mt-3 h-[200px]" aria-label="Monthly expenses bar chart">
          <Bar
            options={baseChartOptions}
            data={{
              labels,
              datasets: [
                {
                  label: "Expenses",
                  data,
                  backgroundColor: "rgba(239, 68, 68, 0.6)",
                  borderRadius: 12,
                  barThickness: 24
                }
              ]
            }}
          />
        </div>
      )}
    </Card>
  );
}

