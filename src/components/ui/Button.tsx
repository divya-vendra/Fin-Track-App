import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md";

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  leftIcon,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full font-medium fintrack-focus transition-colors disabled:cursor-not-allowed disabled:opacity-60";
  const sizeClass =
    size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm";
  const variantClass =
    variant === "primary"
      ? "bg-primary-600 text-white hover:bg-primary-700"
      : variant === "secondary"
      ? "bg-slate-900 text-slate-50 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
      : variant === "danger"
      ? "bg-danger-500 text-white hover:bg-red-600"
      : "bg-transparent text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800";

  return (
    <button
      type="button"
      className={`${base} ${sizeClass} ${variantClass} ${className}`}
      {...rest}
    >
      {leftIcon && <span className="mr-2 text-xs">{leftIcon}</span>}
      {children}
    </button>
  );
}

