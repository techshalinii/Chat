import React from "react";
import { MainLayout } from "@/layouts/MainLayout";
import { ProfileCard } from "@/components/profile/ProfileCard";
import { FiActivity, FiLayers, FiShield, FiFolder, FiMapPin, FiCalendar } from "react-icons/fi";

export const ProfilePage: React.FC = () => {
  // Mock performance statistics to build a premium data layout context
  const stats = [
    { label: "Total Messages", value: "14,820", icon: FiActivity, color: "text-emerald-400 bg-emerald-500/5 border-emerald-500/10" },
    { label: "Channels Joined", value: "32", icon: FiLayers, color: "text-violet-400 bg-violet-500/5 border-violet-500/10" },
    { label: "Shared Resources", value: "418 MB", icon: FiFolder, color: "text-cyan-400 bg-cyan-500/5 border-cyan-500/10" },
  ];

  return (
    <MainLayout>
      {/* Background Decorator Flare */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/3 top-1/4 h-[500px] w-full max-w-5xl rounded-full bg-gradient-to-tr from-indigo-600/5 to-transparent blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Dynamic Structural Grid Container */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          
          {/* Master Column: Primary User Card Component (Spans 4 columns on desktop) */}
          <div className="w-full lg:col-span-4 sticky lg:top-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200/60 bg-white p-1 shadow-sm transition-all dark:border-white/5 dark:bg-slate-900/40 dark:backdrop-blur-xl">
              
              <ProfileCard
                username="John Doe"
                email="john@example.com"
                bio="Welcome to my chat profile"
              />

              {/* Extra Meta Info injected cleanly underneath the core profile card */}
              <div className="border-t border-slate-100 dark:border-white/5 px-5 py-4 space-y-3">
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <FiMapPin className="h-3.5 w-3.5 text-slate-400" />
                  <span>Based in Jamshedpur, IN</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <FiCalendar className="h-3.5 w-3.5 text-slate-400" />
                  <span>Joined September 2025</span>
                </div>
              </div>

            </div>
          </div>

          {/* Detail Column: Stats Grid & Security Panels (Spans 8 columns on desktop) */}
          <div className="w-full space-y-6 lg:col-span-8">
            
            {/* Quick Metrics Header Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div 
                    key={idx} 
                    className="flex items-center gap-4 rounded-2xl border border-slate-200/60 bg-white p-4 shadow-xs dark:border-white/5 dark:bg-slate-900/40 dark:backdrop-blur-xl"
                  >
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${stat.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                        {stat.label}
                      </p>
                      <p className="mt-0.5 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {stat.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Main Operational Panel Area */}
            <div className="rounded-2xl border border-slate-200/60 bg-white p-6 shadow-sm dark:border-white/5 dark:bg-slate-900/40 dark:backdrop-blur-xl">
              <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-white/5">
                <FiShield className="h-5 w-5 text-violet-400" />
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    Workspace Activity
                  </h2>
                  <p className="text-xs text-slate-400">
                    Review recent platform behavior and workspace cryptographic validation.
                  </p>
                </div>
              </div>

              {/* Subdued Empty State Placeholder / Feed Area */}
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 px-4 py-12 text-center dark:border-white/5 bg-slate-50/50 dark:bg-black/10">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-white/5 text-slate-400 mb-3">
                  <FiActivity className="h-5 w-5" />
                </div>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  No recent security events
                </p>
                <p className="mt-1 max-w-xs text-xs text-slate-400">
                  Your cryptographic end-to-end user streams are completely clear and stable.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </MainLayout>
  );
};