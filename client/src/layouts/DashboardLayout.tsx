import React from "react";

import { AppLayout } from "@/components/layout/AppLayout";

interface DashboardLayoutProps {
  children: React.ReactNode;

  title?: string;

  description?: string;

  action?: React.ReactNode;
}

export const DashboardLayout: React.FC<
  DashboardLayoutProps
> = ({
  children,
  title,
  description,
  action,
}) => {
  return (
    <AppLayout>
      <div className="relative flex h-full flex-col overflow-hidden">
        
        {/* Background Glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          
          <div className="absolute -top-20 right-[-80px] h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="absolute bottom-[-100px] left-[-80px] h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
        </div>

        {/* Header */}
        {(title || description || action) && (
          <div className="relative z-10 border-b border-slate-200/70 bg-white/60 px-5 py-5 backdrop-blur-2xl dark:border-white/5 dark:bg-white/[0.02] sm:px-6 lg:px-8">
            
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              
              {/* Left */}
              <div className="min-w-0">
                
                {title && (
                  <h1 className="truncate text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    {title}
                  </h1>
                )}

                {description && (
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
                    {description}
                  </p>
                )}
              </div>

              {/* Right Action */}
              {action && (
                <div className="shrink-0">
                  {action}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="relative z-10 flex-1 overflow-y-auto p-4 sm:p-5 lg:p-6">
          
          {/* Content Container */}
          <div className="mx-auto w-full max-w-7xl">
            
            {/* Inner Card */}
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/70 shadow-sm backdrop-blur-2xl dark:border-white/5 dark:bg-white/[0.03]">
              
              {/* Inner Glow */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-500/5 blur-3xl" />

                <div className="absolute bottom-[-60px] left-[-60px] h-40 w-40 rounded-full bg-indigo-500/5 blur-3xl" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-4 sm:p-6 lg:p-8">
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};