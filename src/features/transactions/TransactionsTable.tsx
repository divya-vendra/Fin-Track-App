import type { Transaction } from "../../types/finance";
import { TransactionRow } from "./TransactionRow";

export interface TransactionsTableProps {
  transactions: Transaction[];
  onEdit: (tx: Transaction) => void;
  onDelete: (id: string) => void;
}

export function TransactionsTable({
  transactions,
  onEdit,
  onDelete
}: TransactionsTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="max-h-[420px] overflow-auto">
        <table className="min-w-full border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-400 dark:bg-slate-900/90 dark:text-slate-500">
            <tr>
              <th scope="col" className="px-2 py-2 font-medium">
                Title
              </th>
              <th scope="col" className="px-2 py-2 font-medium">
                Category
              </th>
              <th scope="col" className="px-2 py-2 text-right font-medium">
                Amount
              </th>
              <th scope="col" className="px-2 py-2 text-right font-medium">
                Date
              </th>
              <th scope="col" className="px-2 py-2 text-right font-medium">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <TransactionRow
                key={tx.id}
                transaction={tx}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

