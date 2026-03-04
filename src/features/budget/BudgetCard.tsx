import { Card } from "../../components/ui/Card";
import { BudgetEditForm } from "./BudgetEditForm";
import { BudgetAlert } from "./BudgetAlert";

export function BudgetCard() {
  return (
    <Card className="space-y-3">
      <div>
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
          Monthly budget
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Define how much you plan to spend this month and get proactive alerts
          as you approach the limit.
        </p>
      </div>
      <BudgetEditForm />
      <BudgetAlert />
    </Card>
  );
}

