import React from "react";

import { AppLayout } from "@/components/layout/AppLayout";

interface MainLayoutProps {
  children: React.ReactNode;

  title?: string;

  subtitle?: string;

  headerAction?: React.ReactNode;
}

export const MainLayout: React.FC<
  MainLayoutProps
> = ({
  children,
  title,
  subtitle,
  headerAction,
}) => {
  return (
    <AppLayout>
      <div className="relative flex min-h-full flex-col overflow-hidden">
        
        {/* Background Effects */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          
          {/* Top Glow */}
          <div className="absolute right-[-100px] top-[-100px] h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

          {/* Bottom Glow */}
          <div className="absolute bottom-[-120px] left-[-100px] h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

          {/* Subtle Grid */}
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
              backgroundSize: "26px 26px",
            }}
          />
        </div>

        {/* Header */}
        {(title || subtitle || headerAction) && (
          <div className="relative z-10 border-b border-slate-200/70 bg-white/60 px-5 py-5 backdrop-blur-2xl dark:border-white/5 dark:bg-white/[0.02] sm:px-6 lg:px-8">
            
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              
              {/* Left */}
              <div className="min-w-0">
                
                {title && (
                  <h1 className="truncate text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    {title}
                  </h1>
                )}

                {subtitle && (
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
                    {subtitle}
                  </p>
                )}
              </div>

              {/* Right Action */}
              {headerAction && (
                <div className="shrink-0">
                  {headerAction}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="relative z-10 flex-1 overflow-y-auto p-4 sm:p-5 lg:p-6">
          
          {/* Content Wrapper */}
          <div className="mx-auto w-full max-w-7xl">
            
            {/* Glass Card */}
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/70 shadow-sm backdrop-blur-2xl dark:border-white/5 dark:bg-white/[0.03]">
              
              {/* Inner Glow */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                
                <div className="absolute -right-20 -top-20 h-44 w-44 rounded-full bg-violet-500/5 blur-3xl" />

                <div className="absolute bottom-[-80px] left-[-80px] h-44 w-44 rounded-full bg-indigo-500/5 blur-3xl" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-4 sm:p-6 lg:p-8">
                {children}
              </div>
            </div>
          </div>
        </main>
      </div>
    </AppLayout>
  );
};