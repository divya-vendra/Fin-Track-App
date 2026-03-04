import type { Transaction } from "../types/finance";
import type { Category } from "../types/finance";

export interface CsvRowError {
  rowNumber: number;
  message: string;
}

export interface CsvImportSummary {
  imported: Transaction[];
  skipped: number;
  errors: CsvRowError[];
}

const REQUIRED_HEADERS = [
  "title",
  "amount",
  "category",
  "type",
  "date"
] as const;

type RequiredHeader = (typeof REQUIRED_HEADERS)[number];

export function serializeTransactionsToCsv(transactions: Transaction[]): string {
  const headers = ["id", "title", "amount", "category", "type", "date", "createdAt"];
  const lines = [headers.join(",")];
  for (const tx of transactions) {
    const values = [
      tx.id,
      escapeCsv(tx.title),
      tx.amount.toString(),
      tx.category,
      tx.type,
      tx.date,
      tx.createdAt
    ];
    lines.push(values.join(","));
  }
  return lines.join("\r\n");
}

function escapeCsv(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function parseCsvText(text: string): string[][] {
  const rows: string[][] = [];
  const lines = text.split(/\r?\n/);
  for (const line of lines) {
    if (!line.trim()) continue;
    rows.push(splitCsvLine(line));
  }
  return rows;
}

function splitCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i]!;
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      result.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

export async function parseTransactionsCsv(
  file: File,
  existingTransactions: Transaction[]
): Promise<CsvImportSummary> {
  const text = await file.text();
  const rows = parseCsvText(text);
  if (rows.length === 0) {
    return { imported: [], skipped: 0, errors: [{ rowNumber: 0, message: "Empty CSV file" }] };
  }

  const headerRow = rows[0]!.map((h) => h.trim().toLowerCase());
  const headerIndex: Partial<Record<RequiredHeader | "id" | "createdat", number>> = {};

  for (const required of REQUIRED_HEADERS) {
    const idx = headerRow.indexOf(required);
    if (idx === -1) {
      return {
        imported: [],
        skipped: 0,
        errors: [
          {
            rowNumber: 0,
            message: `Missing required column '${required}'`
          }
        ]
      };
    }
    headerIndex[required] = idx;
  }

  headerIndex.id = headerRow.indexOf("id");
  headerIndex.createdat = headerRow.indexOf("createdat");

  const imported: Transaction[] = [];
  const errors: CsvRowError[] = [];
  let skipped = 0;

  const existingIds = new Set(existingTransactions.map((tx) => tx.id));

  for (let i = 1; i < rows.length; i += 1) {
    const row = rows[i]!;
    const rowNumber = i + 1;
    try {
      const title = row[headerIndex.title!] ?? "";
      const amountRaw = row[headerIndex.amount!] ?? "";
      const categoryRaw = row[headerIndex.category!] ?? "";
      const typeRaw = row[headerIndex.type!] ?? "";
      const dateRaw = row[headerIndex.date!] ?? "";
      const idRaw =
        headerIndex.id != null && headerIndex.id >= 0 ? row[headerIndex.id] ?? "" : "";
      const createdAtRaw =
        headerIndex.createdat != null && headerIndex.createdat >= 0
          ? row[headerIndex.createdat] ?? ""
          : "";

      const amount = Number.parseFloat(amountRaw);
      if (!title || Number.isNaN(amount) || amount <= 0) {
        throw new Error("Invalid title or amount");
      }

      const category = categoryRaw as Category;
      if (!category) {
        throw new Error("Missing category");
      }

      if (typeRaw !== "income" && typeRaw !== "expense") {
        throw new Error("Invalid type");
      }

      const parsedDate = new Date(dateRaw);
      if (Number.isNaN(parsedDate.getTime())) {
        throw new Error("Invalid date");
      }

      const id = idRaw || `import-${rowNumber}-${parsedDate.getTime()}`;
      if (existingIds.has(id) || imported.some((tx) => tx.id === id)) {
        skipped += 1;
        continue;
      }

      const createdAt =
        createdAtRaw && !Number.isNaN(new Date(createdAtRaw).getTime())
          ? new Date(createdAtRaw).toISOString()
          : new Date().toISOString();

      const tx: Transaction = {
        id,
        title,
        amount,
        category,
        type: typeRaw,
        date: parsedDate.toISOString(),
        createdAt
      };

      imported.push(tx);
    } catch (error) {
      skipped += 1;
      errors.push({
        rowNumber,
        message: error instanceof Error ? error.message : "Unknown error while parsing row"
      });
    }
  }

  return { imported, skipped, errors };
}

