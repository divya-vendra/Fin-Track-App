import { memo, useState } from "react";
import type { Transaction } from "../../types/finance";
import { formatCurrency, formatDate } from "../../utils/format";
import { Badge } from "../../components/ui/Badge";
import { CATEGORY_COLOR_MAP } from "../../constants/categories";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";

export interface TransactionRowProps {
  transaction: Transaction;
  onEdit: (tx: Transaction) => void;
  onDelete: (id: string) => void;
}

export const TransactionRow = memo(function TransactionRow({
  transaction,
  onEdit,
  onDelete
}: TransactionRowProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const categoryColor =
    CATEGORY_COLOR_MAP[transaction.category] ?? "bg-slate-200";

  return (
    <>
      <tr className="border-b border-slate-100 text-xs text-slate-600 last:border-0 dark:border-slate-800">
        <td className="whitespace-nowrap px-2 py-2 text-slate-900 dark:text-slate-50">
          {transaction.title}
        </td>
        <td className="whitespace-nowrap px-2 py-2">
          <Badge
            variant="subtle"
            className={`${categoryColor} bg-opacity-90 text-[11px] text-white`}
          >
            {transaction.category}
          </Badge>
        </td>
        <td className="whitespace-nowrap px-2 py-2 text-right">
          <span
            className={
              transaction.type === "income"
                ? "font-medium text-emerald-500"
                : "font-medium text-red-500"
            }
          >
            {transaction.type === "income" ? "+" : "-"}
            {formatCurrency(transaction.amount)}
          </span>
        </td>
        <td className="whitespace-nowrap px-2 py-2 text-right">
          {formatDate(transaction.date)}
        </td>
        <td className="whitespace-nowrap px-2 py-2 text-right">
          <div className="flex justify-end gap-1">
            <Button
              size="sm"
              variant="ghost"
              className="px-2"
              onClick={() => onEdit(transaction)}
            >
              Edit
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="px-2 text-red-500 hover:text-red-600"
              onClick={() => setConfirmOpen(true)}
            >
              Delete
            </Button>
          </div>
        </td>
      </tr>
      <Modal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Delete transaction?"
      >
        <p className="text-xs text-slate-600 dark:text-slate-300">
          This action cannot be undone. Are you sure you want to permanently
          delete{" "}
          <span className="font-semibold">{transaction.title}</span>?
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setConfirmOpen(false)}
          >
            Cancel
          </Button>
          <Button
            size="sm"
            variant="danger"
            onClick={() => {
              onDelete(transaction.id);
              setConfirmOpen(false);
            }}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </>
  );
});

