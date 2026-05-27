import React from "react";
import {
  Sparkles,
  Inbox,
} from "lucide-react";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<
  EmptyStateProps
> = ({
  icon,
  title,
  description,
  action,
}) => {
  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200/70 bg-white/70 px-6 py-16 text-center shadow-sm backdrop-blur-2xl dark:border-white/5 dark:bg-white/[0.03] sm:px-10">
      
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        
        <div className="absolute -top-10 right-[-40px] h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="absolute bottom-[-40px] left-[-40px] h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex max-w-md flex-col items-center">
        
        {/* Icon */}
        <div className="relative mb-6">
          
          {/* Glow */}
          <div className="absolute inset-0 rounded-3xl bg-violet-500/20 blur-2xl" />

          {/* Icon Container */}
          <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-2xl shadow-violet-500/20">
            
            {icon || (
              <Inbox size={38} />
            )}

            {/* Floating Accent */}
            <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl">
              <Sparkles
                size={14}
                className="text-white"
              />
            </div>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
            {description}
          </p>
        )}

        {/* Action */}
        {action && (
          <div className="mt-7 w-full">
            {action}
          </div>
        )}
      </div>
    </div>
  );
};