import { useContext, useMemo } from "react";
import { FinanceContext } from "../context/FinanceContext";
import type { FinanceState } from "../types/finance";

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) {
    throw new Error("useFinance must be used within a FinanceProvider");
  }
  return ctx;
}

export function useFinanceSelector<T>(
  selector: (state: FinanceState) => T
): T {
  const { state } = useFinance();
  return useMemo(() => selector(state), [selector, state]);
}

