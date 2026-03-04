import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";

export interface EmptyTransactionsStateProps {
  onCreateFirst: () => void;
}

export function EmptyTransactionsState({
  onCreateFirst
}: EmptyTransactionsStateProps) {
  return (
    <Card className="flex h-full flex-col items-center justify-center gap-3 text-center text-sm text-slate-500 dark:text-slate-400">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300">
        💸
      </div>
      <div>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
          No transactions yet
        </p>
        <p className="mt-1 text-xs">
          Start by adding your first income or expense, or import from CSV.
        </p>
      </div>
      <Button size="sm" onClick={onCreateFirst}>
        Add transaction
      </Button>
    </Card>
  );
}

