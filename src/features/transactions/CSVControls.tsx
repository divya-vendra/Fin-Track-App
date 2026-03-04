import { useRef, useState } from "react";
import { Button } from "../../components/ui/Button";
import { Alert } from "../../components/ui/Alert";
import { serializeTransactionsToCsv, parseTransactionsCsv } from "../../utils/csv";
import type { Transaction } from "../../types/finance";

export interface CSVControlsProps {
  transactions: Transaction[];
  onImport: (txs: Transaction[]) => void;
}

export function CSVControls({ transactions, onImport }: CSVControlsProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleExport = () => {
    if (!transactions.length) {
      setMessage("No transactions to export yet.");
      return;
    }

    const csv = serializeTransactionsToCsv(transactions);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "fintrack-transactions.csv";
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Export started. Check your downloads.");
    setError(null);
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 2_000_000) {
      setError("CSV file is too large (max 2MB).");
      setMessage(null);
      return;
    }
    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Please select a valid .csv file.");
      setMessage(null);
      return;
    }

    try {
      const summary = await parseTransactionsCsv(file, transactions);
      if (summary.imported.length) {
        onImport(summary.imported);
      }
      const msgParts: string[] = [];
      if (summary.imported.length) {
        msgParts.push(`Imported ${summary.imported.length} rows.`);
      }
      if (summary.skipped) {
        msgParts.push(`Skipped ${summary.skipped} rows.`);
      }
      if (summary.errors.length) {
        msgParts.push("Some rows had validation issues.");
      }
      setMessage(msgParts.join(" "));
      setError(
        summary.errors[0]?.message
          ? `Example error (row ${summary.errors[0].rowNumber}): ${summary.errors[0].message}`
          : null
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to import CSV file."
      );
      setMessage(null);
    } finally {
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="ghost" onClick={handleExport}>
          Export CSV
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => inputRef.current?.click()}
        >
          Import CSV
        </Button>
        <a
          href="/sample-transactions.csv"
          download
          className="text-xs text-primary-600 underline-offset-2 hover:underline dark:text-primary-400"
        >
          Download sample CSV
        </a>
        <input
          ref={inputRef}
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
      {message && (
        <Alert className="text-[11px]">
          {message}
          {error && (
            <>
              {" "}
              <span className="block text-[11px] text-slate-500 dark:text-slate-300">
                {error}
              </span>
            </>
          )}
        </Alert>
      )}
      {!message && error && (
        <Alert variant="danger" className="text-[11px]">
          {error}
        </Alert>
      )}
    </div>
  );
}

