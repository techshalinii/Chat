import React from "react";
import {
  AlertCircle,
} from "lucide-react";

import { cn } from "@/utils/cn";

interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;

  label?: string;

  hint?: string;

  leftIcon?: React.ReactNode;

  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<
  HTMLInputElement,
  InputProps
>(
  (
    {
      error,
      label,
      hint,
      className,
      leftIcon,
      rightIcon,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <div className="w-full space-y-2">
        
        {/* Label */}
        {label && (
          <label className="block text-sm font-semibold tracking-tight text-slate-700 dark:text-slate-200">
            {label}
          </label>
        )}

        {/* Input Wrapper */}
        <div className="relative">
          
          {/* Left Icon */}
          {leftIcon && (
            <div className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400 dark:text-slate-500">
              {leftIcon}
            </div>
          )}

          {/* Input */}
          <input
            ref={ref}
            disabled={disabled}
            className={cn(
              "h-12 w-full rounded-2xl border bg-white/80 px-4 text-sm text-slate-900 shadow-sm backdrop-blur-xl transition-all duration-200 placeholder:text-slate-400 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-slate-500",

              // Padding
              leftIcon && "pl-11",
              rightIcon && "pr-11",

              // Default
              "border-slate-200/70 dark:border-white/10",

              // Hover
              "hover:border-slate-300 dark:hover:border-white/20",

              // Focus
              "focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10 dark:focus:border-violet-400 dark:focus:ring-violet-500/10",

              // Error
              error &&
                "border-rose-400 bg-rose-50/50 pr-11 text-rose-900 placeholder:text-rose-300 focus:border-rose-500 focus:ring-rose-500/10 dark:border-rose-500/40 dark:bg-rose-500/5 dark:text-rose-200 dark:focus:border-rose-400",

              // Disabled
              disabled &&
                "cursor-not-allowed opacity-60",

              className
            )}
            {...props}
          />

          {/* Right Icon / Error */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            
            {error ? (
              <AlertCircle
                size={18}
                className="text-rose-500"
              />
            ) : (
              rightIcon && (
                <div className="text-slate-400 dark:text-slate-500">
                  {rightIcon}
                </div>
              )
            )}
          </div>
        </div>

        {/* Bottom Text */}
        {(error || hint) && (
          <div className="min-h-[18px]">
            
            {error ? (
              <p className="flex items-center gap-1 text-xs font-medium text-rose-500">
                
                <AlertCircle size={12} />

                {error}
              </p>
            ) : (
              hint && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {hint}
                </p>
              )
            )}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";