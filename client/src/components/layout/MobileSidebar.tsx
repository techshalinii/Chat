import React, { useEffect, useState } from "react";
import {
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

import { Sidebar } from "./Sidebar";

export const MobileSidebar: React.FC = () => {
  const [isOpen, setIsOpen] =
    useState(false);

  // Prevent body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed left-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200/70 bg-white/80 text-slate-700 shadow-lg backdrop-blur-xl transition-all duration-200 hover:scale-105 hover:bg-white dark:border-white/10 dark:bg-slate-900/80 dark:text-white dark:hover:bg-slate-900 lg:hidden"
      >
        <Menu size={20} />
      </button>

      {/* Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-all duration-300 lg:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar Drawer */}
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-[85%] max-w-[340px] transform border-r border-slate-200/70 bg-white/90 shadow-2xl backdrop-blur-2xl transition-all duration-300 dark:border-white/5 dark:bg-slate-950/90 lg:hidden ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200/70 px-5 py-4 dark:border-white/5">
          
          {/* Logo / Title */}
          <div className="flex items-center gap-3">
            
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold text-white shadow-lg shadow-violet-500/20">
              C
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Chats
              </h2>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Mobile Navigation
              </p>
            </div>
          </div>

          {/* Close */}
          <button
            onClick={() => setIsOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="h-[calc(100%-80px)] overflow-y-auto">
          <Sidebar />
        </div>

        {/* Bottom Fade */}
        <div className="pointer-events-none absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-white to-transparent dark:from-slate-950" />
      </aside>

      {/* Floating Hint */}
      {!isOpen && (
        <div className="pointer-events-none fixed bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-4 py-2 text-xs font-medium text-slate-600 shadow-lg backdrop-blur-xl dark:border-white/5 dark:bg-slate-900/80 dark:text-slate-300 lg:hidden">
          <ChevronRight size={14} />
          Swipe or tap menu
        </div>
      )}
    </>
  );
};