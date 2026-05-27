import React from "react";
import { cn } from "@/utils/cn";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ error, label, className, ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label className="block text-sm font-semibold text-slate-700">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full px-4 py-2.5 border rounded-xl transition-all duration-200",
            "bg-slate-50 text-slate-900 border-slate-200 placeholder:text-slate-400",
            "focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100",
            error && "border-red-500 bg-red-50/50 focus:border-red-500 focus:ring-red-100",
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-xs font-medium text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
