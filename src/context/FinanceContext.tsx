import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode
} from "react";
import { v4 as uuidv4 } from "uuid";
import type { FinanceState, Transaction } from "../types/finance";
import { getInitialFinanceState, schedulePersist } from "../utils/storage";

export type FinanceAction =
  | { type: "ADD_TRANSACTION"; payload: Omit<Transaction, "id" | "createdAt"> }
  | { type: "UPDATE_TRANSACTION"; payload: Transaction }
  | { type: "DELETE_TRANSACTION"; payload: { id: string } }
  | { type: "SET_BUDGET"; payload: { budget: number | null } }
  | { type: "IMPORT_TRANSACTIONS"; payload: { transactions: Transaction[]; merge: boolean } };

function sortTransactions(transactions: Transaction[]): Transaction[] {
  return [...transactions].sort((a, b) => {
    if (a.date === b.date) {
      return b.createdAt.localeCompare(a.createdAt);
    }
    return b.date.localeCompare(a.date);
  });
}

export function financeReducer(
  state: FinanceState,
  action: FinanceAction
): FinanceState {
  switch (action.type) {
    case "ADD_TRANSACTION": {
      const now = new Date().toISOString();
      const tx: Transaction = {
        id: uuidv4(),
        createdAt: now,
        ...action.payload
      };
      const transactions = sortTransactions([...state.transactions, tx]);
      return { ...state, transactions };
    }
    case "UPDATE_TRANSACTION": {
      const transactions = sortTransactions(
        state.transactions.map((tx) =>
          tx.id === action.payload.id ? { ...action.payload } : tx
        )
      );
      return { ...state, transactions };
    }
    case "DELETE_TRANSACTION": {
      const transactions = state.transactions.filter(
        (tx) => tx.id !== action.payload.id
      );
      return { ...state, transactions };
    }
    case "SET_BUDGET": {
      return { ...state, budget: action.payload.budget };
    }
    case "IMPORT_TRANSACTIONS": {
      const merged = action.payload.merge
        ? [...state.transactions, ...action.payload.transactions]
        : [...action.payload.transactions];
      const uniqueById = new Map<string, Transaction>();
      for (const tx of merged) {
        uniqueById.set(tx.id, tx);
      }
      const transactions = sortTransactions(Array.from(uniqueById.values()));
      return { ...state, transactions };
    }
    default: {
      return state;
    }
  }
}

interface FinanceContextValue {
  state: FinanceState;
  addTransaction: (input: Omit<Transaction, "id" | "createdAt">) => void;
  updateTransaction: (tx: Transaction) => void;
  deleteTransaction: (id: string) => void;
  setBudget: (budget: number | null) => void;
  importTransactions: (transactions: Transaction[], merge?: boolean) => void;
}

export const FinanceContext = createContext<FinanceContextValue | undefined>(
  undefined
);

export interface FinanceProviderProps {
  children: ReactNode;
}

export function FinanceProvider({ children }: FinanceProviderProps) {
  const [state, dispatch] = useReducer(financeReducer, undefined, () =>
    getInitialFinanceState()
  );

  useEffect(() => {
    schedulePersist(state);
  }, [state]);

  const addTransaction = useCallback(
    (input: Omit<Transaction, "id" | "createdAt">) => {
      dispatch({ type: "ADD_TRANSACTION", payload: input });
    },
    []
  );

  const updateTransaction = useCallback((tx: Transaction) => {
    dispatch({ type: "UPDATE_TRANSACTION", payload: tx });
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    dispatch({ type: "DELETE_TRANSACTION", payload: { id } });
  }, []);

  const setBudget = useCallback((budget: number | null) => {
    dispatch({ type: "SET_BUDGET", payload: { budget } });
  }, []);

  const importTransactions = useCallback(
    (transactions: Transaction[], merge = true) => {
      dispatch({
        type: "IMPORT_TRANSACTIONS",
        payload: { transactions, merge }
      });
    },
    []
  );

  const value = useMemo<FinanceContextValue>(
    () => ({
      state,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      setBudget,
      importTransactions
    }),
    [state, addTransaction, updateTransaction, deleteTransaction, setBudget, importTransactions]
  );

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
}

