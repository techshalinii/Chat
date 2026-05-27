import React from "react";
import {
  Bell,
  LogOut,
  Search,
  Settings,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  const initials =
    user?.username
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950/70">
      
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left */}
        <div className="flex items-center gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold text-white shadow-lg shadow-violet-500/20">
              C
            </div>

            <div className="hidden sm:block">
              <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                Chat App
              </h1>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Real-time conversations
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="hidden lg:flex">
            <div className="relative">
              
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search messages..."
                className="h-11 w-[260px] rounded-2xl border border-slate-200 bg-slate-100 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-500/10 dark:border-white/5 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-violet-500 dark:focus:bg-white/[0.04]"
              />
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Notifications */}
          <button className="relative flex h-11 w-11 items-center justify-center rounded-2xl text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white">
            
            <Bell size={20} />

            {/* Notification Dot */}
            <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-950" />
          </button>

          {/* Settings */}
          <button className="hidden sm:flex h-11 w-11 items-center justify-center rounded-2xl text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white">
            <Settings size={20} />
          </button>

          {/* User */}
          {user && (
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white/70 px-2 py-2 shadow-sm backdrop-blur-xl dark:border-white/5 dark:bg-white/[0.03]">
              
              {/* Avatar */}
              <div className="relative">
                
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="h-10 w-10 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold text-white">
                    {initials}
                  </div>
                )}

                {/* Online */}
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-950" />
              </div>

              {/* User Info */}
              <div className="hidden min-w-0 sm:block">
                <h3 className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {user.username}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Online
                </p>
              </div>

              {/* Logout */}
              <button
                onClick={logout}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition-all duration-200 hover:bg-red-500/10 hover:text-red-500 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-400"
              >
                <LogOut size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};