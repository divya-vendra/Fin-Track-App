import { STORAGE_KEY_FINANCE } from "../constants/theme";
import type { FinanceState, StoredFinanceState, Transaction } from "../types/finance";

export const CURRENT_STORAGE_VERSION = 1;

const DEFAULT_STATE: StoredFinanceState = {
  version: CURRENT_STORAGE_VERSION,
  transactions: [
    {
      id: "seed-1",
      title: "Salary (August)",
      amount: 5000,
      category: "Salary",
      type: "income",
      date: "2024-08-01T09:00:00.000Z",
      createdAt: "2024-08-01T09:00:00.000Z"
    },
    {
      id: "seed-2",
      title: "Rent",
      amount: 1600,
      category: "Bills",
      type: "expense",
      date: "2024-08-02T10:00:00.000Z",
      createdAt: "2024-08-02T10:00:00.000Z"
    },
    {
      id: "seed-3",
      title: "Groceries",
      amount: 220.5,
      category: "Food",
      type: "expense",
      date: "2024-08-04T18:30:00.000Z",
      createdAt: "2024-08-04T18:30:00.000Z"
    },
    {
      id: "seed-4",
      title: "Subway card top-up",
      amount: 45,
      category: "Transport",
      type: "expense",
      date: "2024-08-05T08:15:00.000Z",
      createdAt: "2024-08-05T08:15:00.000Z"
    },
    {
      id: "seed-5",
      title: "Online shopping",
      amount: 120,
      category: "Shopping",
      type: "expense",
      date: "2024-08-06T20:10:00.000Z",
      createdAt: "2024-08-06T20:10:00.000Z"
    },
    {
      id: "seed-6",
      title: "Cinema tickets",
      amount: 32,
      category: "Entertainment",
      type: "expense",
      date: "2024-08-07T21:00:00.000Z",
      createdAt: "2024-08-07T21:00:00.000Z"
    }
  ],
  budget: 3000
};

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function migrateState(raw: unknown): StoredFinanceState | null {
  if (!raw || typeof raw !== "object") return null;
  const candidate = raw as Partial<StoredFinanceState>;
  if (!Array.isArray(candidate.transactions)) {
    return null;
  }

  const version =
    typeof candidate.version === "number" && Number.isFinite(candidate.version)
      ? candidate.version
      : 1;

  // Future migration logic would branch on version.
  const safeTransactions: Transaction[] = candidate.transactions
    .filter((tx): tx is Transaction => {
      if (!tx) return false;
      if (typeof (tx as Transaction).id !== "string") return false;
      if (typeof (tx as Transaction).title !== "string") return false;
      if (typeof (tx as Transaction).amount !== "number") return false;
      if (typeof (tx as Transaction).category !== "string") return false;
      if ((tx as Transaction).type !== "income" && (tx as Transaction).type !== "expense") {
        return false;
      }
      if (typeof (tx as Transaction).date !== "string") return false;
      if (typeof (tx as Transaction).createdAt !== "string") return false;
      return true;
    })
    .map((tx) => ({
      ...tx,
      amount: Math.max(0, tx.amount)
    }));

  const budget =
    typeof candidate.budget === "number" && Number.isFinite(candidate.budget)
      ? Math.max(0, candidate.budget)
      : null;

  return {
    version: version > CURRENT_STORAGE_VERSION ? CURRENT_STORAGE_VERSION : version,
    transactions: safeTransactions,
    budget
  };
}

export function loadStoredState(): StoredFinanceState {
  if (!isBrowser()) return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_FINANCE);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as unknown;
    const migrated = migrateState(parsed);
    return migrated ?? DEFAULT_STATE;
  } catch (error) {
    console.error("Failed to load FinTrack state from storage", error);
    return DEFAULT_STATE;
  }
}

let pendingState: StoredFinanceState | null = null;
let saveTimeoutId: number | null = null;

function writeNow(state: StoredFinanceState): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY_FINANCE, JSON.stringify(state));
  } catch (error) {
    console.error("Failed to persist FinTrack state", error);
  }
}

export function schedulePersist(financeState: FinanceState, delayMs = 700): void {
  if (!isBrowser()) return;

  pendingState = {
    version: CURRENT_STORAGE_VERSION,
    transactions: financeState.transactions,
    budget: financeState.budget
  };

  if (saveTimeoutId != null) {
    window.clearTimeout(saveTimeoutId);
  }

  saveTimeoutId = window.setTimeout(() => {
    if (pendingState) {
      writeNow(pendingState);
      pendingState = null;
    }
    saveTimeoutId = null;
  }, delayMs);
}

export function getInitialFinanceState(): FinanceState {
  const stored = loadStoredState();
  return {
    transactions: stored.transactions,
    budget: stored.budget
  };
}

