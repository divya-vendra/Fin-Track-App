import type { HTMLAttributes } from "react";

type BadgeVariant = "default" | "subtle";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "default",
  className = "",
  ...rest
}: BadgeProps) {
  const base =
    "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium";
  const variantClass =
    variant === "default"
      ? "bg-slate-900 text-slate-50 dark:bg-slate-100 dark:text-slate-900"
      : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200";

  return (
    <span className={`${base} ${variantClass} ${className}`} {...rest} />
  );
}

