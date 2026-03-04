import { useMemo, useState } from "react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { useFinance } from "../../hooks/useFinance";
import type { Transaction, TransactionType } from "../../types/finance";
import { EmptyTransactionsState } from "./EmptyTransactionsState";
import { TransactionFilters, type SortOption } from "./TransactionFilters";
import { TransactionsTable } from "./TransactionsTable";
import { TransactionFormModal } from "./TransactionFormModal";
import { CSVControls } from "./CSVControls";

export function TransactionsSection() {
  const { state, addTransaction, updateTransaction, deleteTransaction, importTransactions } =
    useFinance();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<TransactionType | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<string | "all">("all");
  const [sort, setSort] = useState<SortOption>("date-desc");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [editing, setEditing] = useState<Transaction | null>(null);

  const openCreate = () => {
    setEditing(null);
    setModalMode("create");
    setModalOpen(true);
  };

  const openEdit = (tx: Transaction) => {
    setEditing(tx);
    setModalMode("edit");
    setModalOpen(true);
  };

  const handleSubmit = (input: Omit<Transaction, "id" | "createdAt">) => {
    if (modalMode === "edit" && editing) {
      updateTransaction({ ...editing, ...input });
    } else {
      addTransaction(input);
    }
  };

  const filteredTransactions = useMemo(() => {
    const query = search.trim().toLowerCase();
    let txs = state.transactions;
    if (query) {
      txs = txs.filter(
        (tx) =>
          tx.title.toLowerCase().includes(query) ||
          tx.category.toLowerCase().includes(query)
      );
    }
    if (typeFilter !== "all") {
      txs = txs.filter((tx) => tx.type === typeFilter);
    }
    if (categoryFilter !== "all") {
      txs = txs.filter((tx) => tx.category === categoryFilter);
    }
    const sorted = [...txs];
    sorted.sort((a, b) => {
      switch (sort) {
        case "date-asc":
          return a.date.localeCompare(b.date);
        case "amount-desc":
          return b.amount - a.amount;
        case "amount-asc":
          return a.amount - b.amount;
        case "date-desc":
        default:
          return b.date.localeCompare(a.date);
      }
    });
    return sorted;
  }, [state.transactions, search, typeFilter, categoryFilter, sort]);

  const hasAny = state.transactions.length > 0;

  return (
    <section aria-label="Transactions" className="space-y-3">
      <Card className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              Transactions
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage your incomes and expenses, or bulk import from CSV.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" onClick={openCreate}>
              Add transaction
            </Button>
          </div>
        </div>
        <TransactionFilters
          search={search}
          onSearchChange={setSearch}
          typeFilter={typeFilter}
          onTypeFilterChange={setTypeFilter}
          categoryFilter={categoryFilter}
          onCategoryFilterChange={setCategoryFilter}
          sort={sort}
          onSortChange={setSort}
        />
      </Card>
      {hasAny ? (
        <TransactionsTable
          transactions={filteredTransactions}
          onEdit={openEdit}
          onDelete={deleteTransaction}
        />
      ) : (
        <EmptyTransactionsState onCreateFirst={openCreate} />
      )}
      <CSVControls
        transactions={state.transactions}
        onImport={(txs) => importTransactions(txs, true)}
      />
      <TransactionFormModal
        isOpen={modalOpen}
        mode={modalMode}
        initialTransaction={editing ?? undefined}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </section>
  );
}

