export type TransactionType = "income" | "expense";

export type Category =
  | "Food"
  | "Transport"
  | "Shopping"
  | "Bills"
  | "Salary"
  | "Entertainment"
  | "Others";

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  category: Category;
  type: TransactionType;
  /**
   * ISO 8601 date string representing the transaction date.
   */
  date: string;
  /**
   * ISO 8601 timestamp when the transaction was created.
   */
  createdAt: string;
}

export interface FinanceState {
  transactions: Transaction[];
  /**
   * Monthly budget in the same currency as transactions.
   * Null means no budget set.
   */
  budget: number | null;
}

export interface StoredFinanceState extends FinanceState {
  /**
   * Schema version for LocalStorage migrations.
   */
  version: number;
}
