import { useEffect, useState } from "react";
import { Modal } from "../../components/ui/Modal";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { Button } from "../../components/ui/Button";
import { CATEGORY_OPTIONS } from "../../constants/categories";
import type { Transaction, TransactionType } from "../../types/finance";

export interface TransactionFormModalProps {
  isOpen: boolean;
  mode: "create" | "edit";
  initialTransaction?: Transaction | null;
  onClose: () => void;
  onSubmit: (tx: Omit<Transaction, "id" | "createdAt">) => void;
}

interface FormState {
  title: string;
  amount: string;
  category: string;
  type: TransactionType;
  date: string;
}

export function TransactionFormModal({
  isOpen,
  mode,
  initialTransaction,
  onClose,
  onSubmit
}: TransactionFormModalProps) {
  const [form, setForm] = useState<FormState>({
    title: "",
    amount: "",
    category: CATEGORY_OPTIONS[0]?.value ?? "Food",
    type: "expense",
    date: new Date().toISOString().slice(0, 10)
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (mode === "edit" && initialTransaction) {
      setForm({
        title: initialTransaction.title,
        amount: String(initialTransaction.amount),
        category: initialTransaction.category,
        type: initialTransaction.type,
        date: initialTransaction.date.slice(0, 10)
      });
    } else if (mode === "create" && isOpen) {
      setForm({
        title: "",
        amount: "",
        category: CATEGORY_OPTIONS[0]?.value ?? "Food",
        type: "expense",
        date: new Date().toISOString().slice(0, 10)
      });
    }
  }, [mode, initialTransaction, isOpen]);

  const handleChange = (
    field: keyof FormState,
    value: string | TransactionType
  ) => {
    setError(null);
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    const amount = Number.parseFloat(form.amount);
    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }
    if (Number.isNaN(amount) || amount <= 0) {
      setError("Amount must be greater than zero.");
      return;
    }
    if (!form.date) {
      setError("Date is required.");
      return;
    }
    const parsedDate = new Date(form.date);
    if (Number.isNaN(parsedDate.getTime())) {
      setError("Invalid date.");
      return;
    }

    onSubmit({
      title: form.title.trim(),
      amount,
      category: form.category as Transaction["category"],
      type: form.type,
      date: parsedDate.toISOString()
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === "create" ? "Add transaction" : "Edit transaction"}
    >
      <div className="space-y-3">
        <Input
          label="Title"
          value={form.title}
          onChange={(e) => handleChange("title", e.target.value)}
          placeholder="e.g. Groceries, Salary"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Amount"
            type="number"
            min={0}
            step="0.01"
            value={form.amount}
            onChange={(e) => handleChange("amount", e.target.value)}
          />
          <Select
            label="Type"
            value={form.type}
            onChange={(e) =>
              handleChange("type", e.target.value as TransactionType)
            }
            options={[
              { value: "income", label: "Income" },
              { value: "expense", label: "Expense" }
            ]}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Select
            label="Category"
            value={form.category}
            onChange={(e) => handleChange("category", e.target.value)}
            options={CATEGORY_OPTIONS}
          />
          <Input
            label="Date"
            type="date"
            value={form.date}
            onChange={(e) => handleChange("date", e.target.value)}
          />
        </div>
        {error && (
          <p className="text-xs text-danger-500" role="alert">
            {error}
          </p>
        )}
        <div className="mt-2 flex justify-end gap-2">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button size="sm" onClick={handleSubmit}>
            {mode === "create" ? "Add" : "Save"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

