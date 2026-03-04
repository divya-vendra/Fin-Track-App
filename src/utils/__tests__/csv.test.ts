import { describe, expect, it } from "vitest";
import { serializeTransactionsToCsv } from "../csv";
import type { Transaction } from "../../types/finance";

const sampleTx: Transaction = {
  id: "1",
  title: "Sample",
  amount: 100,
  category: "Food",
  type: "expense",
  date: "2024-08-01T00:00:00.000Z",
  createdAt: "2024-08-01T00:00:00.000Z"
};

describe("csv serialize", () => {
  it("serializes transactions to CSV", () => {
    const csv = serializeTransactionsToCsv([sampleTx]);
    expect(csv).toContain("title,amount,category,type,date,createdAt");
    expect(csv).toContain("Sample");
  });
});

