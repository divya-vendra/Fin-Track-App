import { describe, expect, it } from "vitest";
import type { FinanceState, Transaction } from "../../types/finance";
import { financeReducer } from "../FinanceContext";

const baseState: FinanceState = {
  transactions: [],
  budget: null
};

function makeTx(partial?: Partial<Transaction>): Transaction {
  return {
    id: "1",
    title: "Salary",
    amount: 1000,
    category: "Salary",
    type: "income",
    date: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    ...partial
  };
}

describe("financeReducer", () => {
  it("adds a transaction", () => {
    const next = financeReducer(baseState, {
      type: "ADD_TRANSACTION",
      payload: {
        title: "Salary",
        amount: 1000,
        category: "Salary",
        type: "income",
        date: new Date().toISOString()
      }
    });
    expect(next.transactions.length).toBe(1);
  });

  it("updates a transaction", () => {
    const existing = makeTx({ id: "abc", title: "Old" });
    const state: FinanceState = { ...baseState, transactions: [existing] };
    const updated = { ...existing, title: "New" };
    const next = financeReducer(state, {
      type: "UPDATE_TRANSACTION",
      payload: updated
    });
    expect(next.transactions[0]?.title).toBe("New");
  });

  it("deletes a transaction gracefully", () => {
    const existing = makeTx({ id: "abc" });
    const state: FinanceState = { ...baseState, transactions: [existing] };
    const next = financeReducer(state, {
      type: "DELETE_TRANSACTION",
      payload: { id: "abc" }
    });
    expect(next.transactions.length).toBe(0);
  });

  it("sets budget", () => {
    const next = financeReducer(baseState, {
      type: "SET_BUDGET",
      payload: { budget: 500 }
    });
    expect(next.budget).toBe(500);
  });
}
