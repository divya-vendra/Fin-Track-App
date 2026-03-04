import { useMemo } from "react";
import { Line } from "react-chartjs-2";
import { useFinanceSelector } from "../../hooks/useFinance";
import { getMonthlySeries } from "../../utils/selectors";
import { Card } from "../../components/ui/Card";

export function IncomeVsExpenseLine() {
  const transactions = useFinanceSelector((s) => s.transactions);

  const { labels, income, expense } = useMemo(() => {
    const series = getMonthlySeries(transactions);
    return {
      labels: series.map((p) => p.label),
      income: series.map((p) => p.income),
      expense: series.map((p) => p.expense)
    };
  }, [transactions]);

  const hasData =
    income.some((v) => v > 0) || expense.some((v) => v > 0);

  return (
    <Card className="h-64">
      <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-50">
        Income vs expenses trend
      </h3>
      {!hasData ? (
        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
          Add income and expense transactions across months to see trends.
        </p>
      ) : (
        <div className="mt-3 h-[200px]" aria-label="Income vs expense line chart">
          <Line
            data={{
              labels,
              datasets: [
                {
                  label: "Income",
                  data: income,
                  borderColor: "rgba(34, 197, 94, 1)",
                  backgroundColor: "rgba(34, 197, 94, 0.3)",
                  tension: 0.3,
                  fill: true
                },
                {
                  label: "Expenses",
                  data: expense,
                  borderColor: "rgba(239, 68, 68, 1)",
                  backgroundColor: "rgba(239, 68, 68, 0.25)",
                  tension: 0.3,
                  fill: true
                }
              ]
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: "bottom",
                  labels: { usePointStyle: true }
                }
              },
              scales: {
                y: {
                  beginAtZero: true
                }
              }
            }}
          />
        </div>
      )}
    </Card>
  );
}

