import type { HTMLAttributes } from "react";

export interface ToggleProps
  extends Omit<HTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel: string;
}

export function Toggle({
  checked,
  onChange,
  ariaLabel,
  className = "",
  ...rest
}: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={ariaLabel}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-7 w-12 items-center rounded-full border border-slate-300 bg-slate-100 px-0.5 transition-colors fintrack-focus dark:border-slate-700 dark:bg-slate-900 ${
        checked ? "bg-slate-900 dark:bg-slate-100" : ""
      } ${className}`}
      {...rest}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform dark:bg-slate-100 ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

