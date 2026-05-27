import React from "react";
import {
  MessageCircle,
  User,
  Settings,
  ChevronRight,
  Sparkles,
} from "lucide-react";

import {
  Link,
  useLocation,
} from "react-router-dom";

export const Sidebar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    {
      label: "Chats",
      path: "/chat",
      icon: MessageCircle,
      badge: "12",
    },
    {
      label: "Profile",
      path: "/profile",
      icon: User,
    },
    {
      label: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="relative flex h-screen w-72 flex-col overflow-hidden border-r border-slate-200/70 bg-white/80 backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950/70">
      
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        
        <div className="absolute left-[-60px] top-[-60px] h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="absolute bottom-[-80px] right-[-80px] h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      {/* Header */}
      <div className="relative z-10 border-b border-slate-200/70 px-6 py-6 dark:border-white/5">
        
        <div className="flex items-center gap-4">
          
          {/* Logo */}
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 text-lg font-bold text-white shadow-xl shadow-violet-500/20">
            C
          </div>

          {/* Title */}
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Chat App
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Stay connected instantly
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="relative z-10 flex-1 overflow-y-auto px-4 py-6">
        
        {/* Section Label */}
        <div className="mb-4 flex items-center gap-2 px-3">
          <Sparkles
            size={14}
            className="text-violet-500"
          />

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            Navigation
          </p>
        </div>

        {/* Nav Items */}
        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive =
              location.pathname === item.path;

            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`group flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20"
                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                }`}
              >
                
                {/* Left */}
                <div className="flex items-center gap-3">
                  
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 ${
                      isActive
                        ? "bg-white/15 text-white"
                        : "bg-slate-100 text-slate-600 group-hover:bg-slate-200 dark:bg-white/5 dark:text-slate-400 dark:group-hover:bg-white/10"
                    }`}
                  >
                    <Icon size={18} />
                  </div>

                  <span className="text-sm font-semibold">
                    {item.label}
                  </span>
                </div>

                {/* Right */}
                <div className="flex items-center gap-2">
                  
                  {/* Badge */}
                  {item.badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        isActive
                          ? "bg-white/15 text-white"
                          : "bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}

                  <ChevronRight
                    size={16}
                    className={`transition-transform duration-200 ${
                      isActive
                        ? "translate-x-0 text-white"
                        : "text-slate-400 group-hover:translate-x-1"
                    }`}
                  />
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="relative z-10 border-t border-slate-200/70 p-5 dark:border-white/5">
        
        <div className="rounded-3xl border border-slate-200/70 bg-white/70 p-4 shadow-sm backdrop-blur-xl dark:border-white/5 dark:bg-white/[0.03]">
          
          <div className="flex items-start gap-3">
            
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20">
              ✨
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                Upgrade Experience
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Get faster messaging and premium
                features.
              </p>
            </div>
          </div>

          <button className="mt-4 flex h-11 w-full items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-200 hover:scale-[1.02] hover:shadow-violet-500/30">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
};