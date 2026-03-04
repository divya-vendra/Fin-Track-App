import type { FinanceState, Transaction } from "../types/finance";
import { getMonthKey } from "./format";

export interface BudgetMetrics {
  budget: number | null;
  spentThisMonth: number;
  remaining: number | null;
  utilizationPercent: number | null;
}

export interface CategoryTotals {
  [category: string]: number;
}

export interface MonthlySeriesPoint {
  monthKey: string;
  label: string;
  income: number;
  expense: number;
}

export function getTotalIncome(transactions: Transaction[]): number {
  return transactions
    .filter((tx) => tx.type === "income")
    .reduce((acc, tx) => acc + tx.amount, 0);
}

export function getTotalExpenses(transactions: Transaction[]): number {
  return transactions
    .filter((tx) => tx.type === "expense")
    .reduce((acc, tx) => acc + tx.amount, 0);
}

export function getNetBalance(transactions: Transaction[]): number {
  return getTotalIncome(transactions) - getTotalExpenses(transactions);
}

export function getCurrentMonthSpend(transactions: Transaction[]): number {
  const now = new Date();
  const currentKey = getMonthKey(now.toISOString());
  return transactions
    .filter(
      (tx) => tx.type === "expense" && getMonthKey(tx.date) === currentKey
    )
    .reduce((acc, tx) => acc + tx.amount, 0);
}

export function getBudgetMetrics(state: FinanceState): BudgetMetrics {
  const { budget, transactions } = state;
  const spentThisMonth = getCurrentMonthSpend(transactions);
  if (budget == null || budget <= 0) {
    return {
      budget: null,
      spentThisMonth,
      remaining: null,
      utilizationPercent: null
    };
  }
  const remaining = budget - spentThisMonth;
  const utilizationPercent = (spentThisMonth / budget) * 100;
  return {
    budget,
    spentThisMonth,
    remaining,
    utilizationPercent
  };
}

export function getCategoryTotals(transactions: Transaction[]): CategoryTotals {
  return transactions
    .filter((tx) => tx.type === "expense")
    .reduce<CategoryTotals>((acc, tx) => {
      acc[tx.category] = (acc[tx.category] ?? 0) + tx.amount;
      return acc;
    }, {});
}

export function getMonthlySeries(
  transactions: Transaction[]
): MonthlySeriesPoint[] {
  const map = new Map<string, MonthlySeriesPoint>();

  for (const tx of transactions) {
    const key = getMonthKey(tx.date);
    if (key === "invalid") continue;
    const existing = map.get(key);
    const base: MonthlySeriesPoint =
      existing ??
      ({
        monthKey: key,
        label: key,
        income: 0,
        expense: 0
      } as MonthlySeriesPoint);

    if (tx.type === "income") {
      base.income += tx.amount;
    } else if (tx.type === "expense") {
      base.expense += tx.amount;
    }
    map.set(key, base);
  }

  return Array.from(map.values()).sort((a, b) =>
    a.monthKey.localeCompare(b.monthKey)
  );
}

