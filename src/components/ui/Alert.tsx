import type { HTMLAttributes, ReactNode } from "react";

type AlertVariant = "info" | "success" | "warning" | "danger";

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  icon?: ReactNode;
}

export function Alert({
  variant = "info",
  icon,
  className = "",
  ...rest
}: AlertProps) {
  const base =
    "flex items-start gap-2 rounded-2xl px-3 py-2 text-xs leading-snug";
  const variantClass =
    variant === "success"
      ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-100"
      : variant === "warning"
      ? "bg-amber-50 text-amber-800 dark:bg-amber-900/30 dark:text-amber-100"
      : variant === "danger"
      ? "bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-100"
      : "bg-slate-100 text-slate-700 dark:bg-slate-800/60 dark:text-slate-100";

  return (
    <div
      role={variant === "danger" || variant === "warning" ? "alert" : "status"}
      className={`${base} ${variantClass} ${className}`}
      {...rest}
    >
      {icon && <span className="mt-0.5 text-[11px]">{icon}</span>}
      <div>{rest.children}</div>
    </div>
  );
}

