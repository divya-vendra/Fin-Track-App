import { useMemo } from "react";
import { Pie } from "react-chartjs-2";
import { useFinanceSelector } from "../../hooks/useFinance";
import { getCategoryTotals } from "../../utils/selectors";
import { Card } from "../../components/ui/Card";
import { CATEGORY_DEFINITIONS } from "../../constants/categories";

export function CategoryPie() {
  const transactions = useFinanceSelector((s) => s.transactions);

  const { labels, values, colors } = useMemo(() => {
    const totals = getCategoryTotals(transactions);
    const labelsInner: string[] = [];
    const valuesInner: number[] = [];
    const colorsInner: string[] = [];
    CATEGORY_DEFINITIONS.forEach((cat) => {
      const value = totals[cat.value] ?? 0;
      if (value > 0) {
        labelsInner.push(cat.label);
        valuesInner.push(value);
        colorsInner.push(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--tw-color-primary"
          ) || cat.colorClass
        );
      }
    });
    return { labels: labelsInner, values: valuesInner, colors: colorsInner };
  }, [transactions]);

  const hasData = values.some((v) => v > 0);

  return (
    <Card className="h-64">
      <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-50">
        Category distribution
      </h3>
      {!hasData ? (
        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
          Once you log expenses, you&apos;ll see how they break down by
          category.
        </p>
      ) : (
        <div className="mt-3 h-[200px]" aria-label="Category distribution pie chart">
          <Pie
            data={{
              labels,
              datasets: [
                {
                  data: values,
                  backgroundColor: [
                    "rgba(34, 197, 94, 0.7)",
                    "rgba(56, 189, 248, 0.7)",
                    "rgba(129, 140, 248, 0.7)",
                    "rgba(234, 179, 8, 0.7)",
                    "rgba(59, 130, 246, 0.7)",
                    "rgba(236, 72, 153, 0.7)",
                    "rgba(148, 163, 184, 0.7)"
                  ]
                }
              ]
            }}
            options={{
              plugins: {
                legend: {
                  position: "bottom",
                  labels: { usePointStyle: true, boxWidth: 8 }
                }
              }
            }}
          />
        </div>
      )}
    </Card>
  );
}

