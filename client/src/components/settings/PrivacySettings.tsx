import React, { useState } from "react";
import {
  Lock,
  ShieldCheck,
  MessageCircle,
  EyeOff,
  Globe,
} from "lucide-react";

export const PrivacySettings: React.FC =
  () => {
    const [isPrivate, setIsPrivate] =
      useState(false);

    const [allowMessages, setAllowMessages] =
      useState(true);

    const [showOnlineStatus, setShowOnlineStatus] =
      useState(true);

    const [showReadReceipts, setShowReadReceipts] =
      useState(true);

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
        icon: Lock,
        title: "Private Account",
        description:
          "Only approved users can view your profile and activity",
        value: isPrivate,
        onChange: setIsPrivate,
      },
      {
        icon: MessageCircle,
        title: "Allow Messages",
        description:
          "Let other users send you direct messages",
        value: allowMessages,
        onChange: setAllowMessages,
      },
      {
        icon: Globe,
        title: "Show Online Status",
        description:
          "Display when you are active or online",
        value: showOnlineStatus,
        onChange: setShowOnlineStatus,
      },
      {
        icon: EyeOff,
        title: "Read Receipts",
        description:
          "Allow others to see when you read messages",
        value: showReadReceipts,
        onChange: setShowReadReceipts,
      },
    ];

    return (
      <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 shadow-xl backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950/70">
        
        {/* Header */}
        <div className="relative overflow-hidden border-b border-slate-200/70 px-6 py-6 dark:border-white/5">
          
          {/* Glow */}
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo-500/10 blur-3xl" />

          <div className="relative z-10 flex items-center gap-4">
            
            {/* Icon */}
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20">
              <ShieldCheck size={26} />
            </div>

            {/* Text */}
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Privacy Settings
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Control your visibility and account
                privacy preferences
              </p>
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

        {/* Privacy Notice */}
        <div className="border-t border-slate-200/70 px-5 py-4 dark:border-white/5">
          
          <div className="flex items-start gap-3 rounded-2xl bg-slate-50/80 p-4 dark:bg-white/[0.03]">
            
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/20">
              <ShieldCheck size={16} />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                Your Privacy Matters
              </h4>

              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                These settings help you control
                your account visibility, messaging,
                and activity information across the
                platform.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };