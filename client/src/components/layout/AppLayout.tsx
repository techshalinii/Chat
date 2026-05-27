import React from "react";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { MobileSidebar } from "./MobileSidebar";

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<
  AppLayoutProps
> = ({ children }) => {
  return (
    <div className="relative flex h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900 dark:from-slate-950 dark:via-[#0f172a] dark:to-slate-950 dark:text-white">
      
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        
        <div className="absolute left-[-120px] top-[-120px] h-[320px] w-[320px] rounded-full bg-violet-500/10 blur-3xl" />

        <div className="absolute bottom-[-140px] right-[-140px] h-[320px] w-[320px] rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      {/* Desktop Sidebar */}
      <aside className="relative z-20 hidden h-full border-r border-slate-200/70 bg-white/70 backdrop-blur-2xl dark:border-white/5 dark:bg-white/[0.03] lg:block">
        <Sidebar />
      </aside>

      {/* Mobile Sidebar */}
      <div className="lg:hidden">
        <MobileSidebar />
      </div>

      {/* Main Layout */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col overflow-hidden">
        
        {/* Navbar */}
        <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/75 backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950/60">
          <Navbar />
        </header>

        {/* Main Content */}
        <main className="relative flex-1 overflow-hidden">
          
          {/* Scrollable Content */}
          <div className="h-full overflow-y-auto px-3 py-3 sm:px-5 sm:py-5">
            
            {/* Content Card */}
            <div className="min-h-full rounded-3xl border border-slate-200/70 bg-white/80 shadow-sm backdrop-blur-xl dark:border-white/5 dark:bg-white/[0.03]">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};