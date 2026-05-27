import React, { useState } from "react";
import {
  Sun,
  Moon,
  Monitor,
  Check,
  Palette,
} from "lucide-react";

export const ThemeSettings: React.FC =
  () => {
    const [theme, setTheme] =
      useState("light");

    const themes = [
      {
        id: "light",
        title: "Light",
        description:
          "Bright and clean appearance",
        icon: Sun,
        preview:
          "bg-gradient-to-br from-white to-slate-100",
      },
      {
        id: "dark",
        title: "Dark",
        description:
          "Dimmed interface for low light",
        icon: Moon,
        preview:
          "bg-gradient-to-br from-slate-900 to-slate-700",
      },
      {
        id: "auto",
        title: "Auto",
        description:
          "Matches your system settings",
        icon: Monitor,
        preview:
          "bg-gradient-to-br from-slate-200 via-slate-800 to-slate-100",
      },
    ];

    return (
      <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 shadow-xl backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950/70">
        
        {/* Header */}
        <div className="relative overflow-hidden border-b border-slate-200/70 px-6 py-6 dark:border-white/5">
          
          {/* Glow */}
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative z-10 flex items-center gap-4">
            
            {/* Icon */}
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20">
              <Palette size={26} />
            </div>

            {/* Text */}
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Theme Settings
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Personalize the appearance of your
                application
              </p>
            </div>
          </div>
        </div>

        {/* Theme Options */}
        <div className="grid gap-4 p-5 sm:grid-cols-3">
          
          {themes.map((item) => {
            const Icon = item.icon;

            const isActive =
              theme === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setTheme(item.id)
                }
                className={`group relative overflow-hidden rounded-3xl border p-4 text-left transition-all duration-300 ${
                  isActive
                    ? "border-violet-500 bg-violet-500/5 shadow-lg shadow-violet-500/10"
                    : "border-slate-200/70 bg-white/70 hover:border-violet-300 hover:shadow-md dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-violet-500/20"
                }`}
              >
                
                {/* Active Indicator */}
                {isActive && (
                  <div className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md">
                    <Check size={14} />
                  </div>
                )}

                {/* Theme Preview */}
                <div
                  className={`mb-4 h-28 rounded-2xl border border-white/10 shadow-inner ${item.preview}`}
                >
                  <div className="flex h-full items-center justify-center">
                    <div className="rounded-2xl bg-white/20 p-3 backdrop-blur-xl">
                      <Icon
                        size={28}
                        className={`${
                          item.id === "dark"
                            ? "text-white"
                            : "text-slate-900"
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>

                {/* Glow Hover */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-violet-500/10 blur-3xl" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200/70 px-5 py-4 dark:border-white/5">
          
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Theme changes are applied instantly
              and synced across your devices.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
              
              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              Active Theme:{" "}
              {theme.charAt(0).toUpperCase() +
                theme.slice(1)}
            </div>
          </div>
        </div>
      </div>
    );
  };