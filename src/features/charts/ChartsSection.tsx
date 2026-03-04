import { ExpensesByMonthBar } from "./ExpensesByMonthBar";
import { CategoryPie } from "./CategoryPie";
import { IncomeVsExpenseLine } from "./IncomeVsExpenseLine";

export function ChartsSection() {
  return (
    <section aria-label="Spending charts" className="space-y-3">
      <div className="grid gap-3 md:grid-cols-2">
        <ExpensesByMonthBar />
        <CategoryPie />
      </div>
      <IncomeVsExpenseLine />
    </section>
  );
}

