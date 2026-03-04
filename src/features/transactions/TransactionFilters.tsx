import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { CATEGORY_OPTIONS } from "../../constants/categories";
import { useDebouncedValue } from "../../hooks/useDebouncedValue";
import type { TransactionType } from "../../types/finance";

export type SortOption =
  | "date-desc"
  | "date-asc"
  | "amount-desc"
  | "amount-asc";

export interface TransactionFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  typeFilter: TransactionType | "all";
  onTypeFilterChange: (value: TransactionType | "all") => void;
  categoryFilter: string | "all";
  onCategoryFilterChange: (value: string | "all") => void;
  sort: SortOption;
  onSortChange: (value: SortOption) => void;
}

export function TransactionFilters({
  search,
  onSearchChange,
  typeFilter,
  onTypeFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  sort,
  onSortChange
}: TransactionFiltersProps) {
  const debouncedSearch = useDebouncedValue(search);

  // Keep external search state in sync as user types
  if (debouncedSearch !== search) {
    onSearchChange(debouncedSearch);
  }

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-1 flex-col gap-2 md:flex-row">
        <div className="w-full md:w-1/2">
          <Input
            label="Search"
            placeholder="Search by title or category"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <div className="flex w-full flex-1 gap-2">
          <Select
            label="Type"
            value={typeFilter}
            onChange={(e) =>
              onTypeFilterChange(e.target.value as TransactionType | "all")
            }
            options={[
              { value: "all", label: "All types" },
              { value: "income", label: "Income" },
              { value: "expense", label: "Expense" }
            ]}
          />
          <Select
            label="Category"
            value={categoryFilter}
            onChange={(e) =>
              onCategoryFilterChange(
                e.target.value === "all" ? "all" : e.target.value
              )
            }
            options={[
              { value: "all", label: "All categories" },
              ...CATEGORY_OPTIONS
            ]}
          />
        </div>
      </div>
      <div className="w-full md:w-40">
        <Select
          label="Sort by"
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          options={[
            { value: "date-desc", label: "Date (newest)" },
            { value: "date-asc", label: "Date (oldest)" },
            { value: "amount-desc", label: "Amount (high→low)" },
            { value: "amount-asc", label: "Amount (low→high)" }
          ]}
        />
      </div>
    </div>
  );
}

