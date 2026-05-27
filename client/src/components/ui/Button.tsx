import React from "react";
import { Loader2 } from "lucide-react";

import { cn } from "@/utils/cn";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "secondary"
    | "danger"
    | "outline"
    | "ghost";

  size?: "sm" | "md" | "lg";

  isLoading?: boolean;

  fullWidth?: boolean;

  leftIcon?: React.ReactNode;

  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<
  HTMLButtonElement,
  ButtonProps
>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      fullWidth = false,
      className,
      children,
      disabled,
      leftIcon,
      rightIcon,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "relative inline-flex items-center justify-center overflow-hidden rounded-2xl font-semibold transition-all duration-200 active:scale-[0.98] focus:outline-none focus:ring-4 disabled:pointer-events-none disabled:opacity-50";

    const variants = {
      primary:
        "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20 hover:scale-[1.02] hover:shadow-violet-500/30 focus:ring-violet-500/20",

      secondary:
        "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.08] focus:ring-slate-300/30",

      danger:
        "bg-gradient-to-r from-rose-500 to-red-600 text-white shadow-lg shadow-rose-500/20 hover:scale-[1.02] hover:shadow-rose-500/30 focus:ring-rose-500/20",

      outline:
        "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:bg-white/[0.05] dark:hover:border-white/20 focus:ring-slate-300/20",

      ghost:
        "bg-transparent text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.05] focus:ring-slate-300/20",
    };

    const sizes = {
      sm: "h-9 px-4 text-sm gap-2",

      md: "h-11 px-5 text-sm gap-2.5",

      lg: "h-13 px-7 text-base gap-3",
    };

    return (
      <button
        ref={ref}
        disabled={isLoading || disabled}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {/* Glow */}
        {variant === "primary" && (
          <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100" />
        )}

        {/* Content */}
        <span className="relative z-10 flex items-center justify-center gap-2">
          
          {/* Loading */}
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />

              <span>Loading...</span>
            </>
          ) : (
            <>
              {leftIcon && (
                <span className="flex items-center">
                  {leftIcon}
                </span>
              )}

              {children && (
                <span>{children}</span>
              )}

              {rightIcon && (
                <span className="flex items-center">
                  {rightIcon}
                </span>
              )}
            </>
          )}
        </span>
      </button>
    );
  }
);

Button.displayName = "Button";