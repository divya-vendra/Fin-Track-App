import type { HTMLAttributes } from "react";

export function Card({
  className = "",
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`fintrack-card border border-slate-100/80 p-4 dark:border-slate-800/80 ${className}`}
      {...rest}
    />
  );
}

