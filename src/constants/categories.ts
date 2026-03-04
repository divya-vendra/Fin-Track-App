import type { Category } from "../types/finance";

export interface CategoryDefinition {
  value: Category;
  label: string;
  /**
   * Tailwind class for background color, used for badges and charts.
   */
  colorClass: string;
}

export const CATEGORY_DEFINITIONS: CategoryDefinition[] = [
  { value: "Food", label: "Food", colorClass: "bg-emerald-500" },
  { value: "Transport", label: "Transport", colorClass: "bg-sky-500" },
  { value: "Shopping", label: "Shopping", colorClass: "bg-violet-500" },
  { value: "Bills", label: "Bills & Utilities", colorClass: "bg-amber-500" },
  { value: "Salary", label: "Salary", colorClass: "bg-blue-600" },
  { value: "Entertainment", label: "Entertainment", colorClass: "bg-pink-500" },
  { value: "Others", label: "Others", colorClass: "bg-slate-400" }
];

export const CATEGORY_OPTIONS = CATEGORY_DEFINITIONS.map((cat) => ({
  value: cat.value,
  label: cat.label
}));

export const CATEGORY_COLOR_MAP: Record<Category, string> = CATEGORY_DEFINITIONS.reduce(
  (acc, cat) => {
    acc[cat.value] = cat.colorClass;
    return acc;
  },
  {} as Record<Category, string>
);
