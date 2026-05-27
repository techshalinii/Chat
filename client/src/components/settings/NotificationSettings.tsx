import React, { useState } from "react";
import {
  Bell,
  Volume2,
  Moon,
  Smartphone,
} from "lucide-react";

export const NotificationSettings: React.FC =
  () => {
    const [notifications, setNotifications] =
      useState(true);

    const [sound, setSound] =
      useState(true);

    const [desktopAlerts, setDesktopAlerts] =
      useState(false);

    const [doNotDisturb, setDoNotDisturb] =
      useState(false);

    const ToggleSwitch = ({
      checked,
      onChange,
    }: {
      checked: boolean;
      onChange: (
        value: boolean
      ) => void;
    }) => (
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 ${
          checked
            ? "bg-gradient-to-r from-violet-600 to-indigo-600"
            : "bg-slate-300 dark:bg-slate-700"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
            checked
              ? "translate-x-6"
              : "translate-x-1"
          }`}
        />
      </button>
    );

    const settings = [
      {
        icon: Bell,
        title: "Push Notifications",
        description:
          "Receive real-time message alerts",
        value: notifications,
        onChange: setNotifications,
      },
      {
        icon: Volume2,
        title: "Notification Sound",
        description:
          "Play sound for new messages",
        value: sound,
        onChange: setSound,
      },
      {
        icon: Smartphone,
        title: "Desktop Alerts",
        description:
          "Show notifications on desktop",
        value: desktopAlerts,
        onChange: setDesktopAlerts,
      },
      {
        icon: Moon,
        title: "Do Not Disturb",
        description:
          "Mute all incoming notifications",
        value: doNotDisturb,
        onChange: setDoNotDisturb,
      },
    ];

    return (
      <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 shadow-xl backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950/70">
        
        {/* Header */}
        <div className="relative overflow-hidden border-b border-slate-200/70 px-6 py-6 dark:border-white/5">
          
          {/* Glow */}
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative z-10">
            
            <div className="flex items-center gap-4">
              
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20">
                <Bell size={26} />
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Notification Settings
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Customize how you receive alerts
                  and updates
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="space-y-3 p-5">
          
          {settings.map((setting) => {
            const Icon = setting.icon;

            return (
              <div
                key={setting.title}
                className="group flex items-center justify-between rounded-2xl border border-slate-200/70 bg-white/70 p-4 transition-all duration-200 hover:border-violet-300 hover:shadow-md dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-violet-500/20"
              >
                
                {/* Left */}
                <div className="flex min-w-0 items-center gap-4">
                  
                  {/* Icon */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 transition-all duration-200 group-hover:bg-violet-100 group-hover:text-violet-600 dark:bg-white/5 dark:text-slate-400 dark:group-hover:bg-violet-500/10 dark:group-hover:text-violet-400">
                    <Icon size={20} />
                  </div>

                  {/* Content */}
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {setting.title}
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {setting.description}
                    </p>
                  </div>
                </div>

                {/* Toggle */}
                <ToggleSwitch
                  checked={setting.value}
                  onChange={setting.onChange}
                />
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200/70 px-5 py-4 dark:border-white/5">
          
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Your preferences are automatically
              saved across devices.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
              
              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              Synced
            </div>
          </div>
        </div>
      </div>
    );
  };