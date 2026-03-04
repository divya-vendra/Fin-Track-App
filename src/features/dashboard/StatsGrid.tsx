import { memo } from "react";
import { Card } from "../../components/ui/Card";

export interface StatItem {
  id: string;
  label: string;
  value: string;
  tone?: "neutral" | "positive" | "negative";
  sublabel?: string;
}

export interface StatsGridProps {
  stats: StatItem[];
}

export const StatsGrid = memo(function StatsGrid({ stats }: StatsGridProps) {
  return (
    <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.id} className="relative overflow-hidden">
          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
            {stat.label}
          </p>
          <p
            className={`mt-2 text-xl font-semibold ${
              stat.tone === "positive"
                ? "text-emerald-500"
                : stat.tone === "negative"
                ? "text-red-500"
                : "text-slate-900 dark:text-slate-50"
            }`}
          >
            {stat.value}
          </p>
          {stat.sublabel && (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {stat.sublabel}
            </p>
          )}
        </Card>
      ))}
    </section>
  );
});

