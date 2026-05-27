import React, { useState } from "react";
import { MainLayout } from "@/layouts/MainLayout";
import { ThemeSettings } from "@/components/settings/ThemeSettings";
import { NotificationSettings } from "@/components/settings/NotificationSettings";
import { PrivacySettings } from "@/components/settings/PrivacySettings";
import { FiSliders, FiBell, FiShield, FiUser } from "react-icons/fi";

// Define active section keys for safety and clarity
type SettingsSection = "appearance" | "notifications" | "privacy";

export const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SettingsSection>("appearance");

  // Dynamically map navigation items with clean semantic attributes
  const navItems = [
    { id: "appearance", label: "Appearance", desc: "Themes and visual tuning", icon: FiSliders },
    { id: "notifications", label: "Notifications", desc: "Manage alerts and pings", icon: FiBell },
    { id: "privacy", label: "Privacy & Security", desc: "Data access and encryption", icon: FiShield },
  ] as const;

  // Handle active panel state transitions cleanly
  const renderSection = () => {
    switch (activeTab) {
      case "appearance":
        return <ThemeSettings />;
      case "notifications":
        return <NotificationSettings />;
      case "privacy":
        return <PrivacySettings />;
      default:
        return <ThemeSettings />;
    }
  };

  return (
    <MainLayout>
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Header Block Section */}
        <div className="mb-10 border-b border-slate-200/60 pb-6 dark:border-white/5">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Account Settings
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            Configure your space metrics, preference schemes, and secure chat pipelines.
          </p>
        </div>

        {/* Dynamic Multi-Column Master/Detail Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          
          {/* Sidebar Tabs Area (Spans 4 columns on large screens) */}
          <nav className="flex overflow-x-auto gap-1 pb-3 lg:col-span-4 lg:flex-col lg:overflow-x-visible lg:pb-0 scrollbar-none">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`group flex flex-1 lg:flex-initial items-start gap-3.5 rounded-xl px-4 py-3 text-left transition-all duration-200 whitespace-nowrap lg:whitespace-normal ${
                    isActive
                      ? "bg-violet-600 text-white shadow-md shadow-violet-600/10 dark:shadow-none"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
                  }`}
                >
                  {/* Tab Icon Element */}
                  <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isActive ? "text-white" : "text-slate-400 group-hover:text-slate-500 dark:group-hover:text-slate-300"
                  }`} />
                  
                  {/* Text Container Structure */}
                  <div className="hidden sm:block lg:block">
                    <p className="text-sm font-semibold tracking-wide">
                      {item.label}
                    </p>
                    <p className={`mt-0.5 text-xs hidden lg:block font-normal leading-normal ${
                      isActive ? "text-violet-200" : "text-slate-400 dark:text-slate-500"
                    }`}>
                      {item.desc}
                    </p>
                  </div>

                  {/* Fallback label fallback for small mobile viewports */}
                  <span className="sm:hidden text-sm font-semibold tracking-wide">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Contextual Active Configuration Panel (Spans 8 columns) */}
          <div className="w-full lg:col-span-8">
            <div className="rounded-2xl border border-slate-200/60 bg-white p-5 sm:p-6 md:p-8 shadow-sm dark:border-white/5 dark:bg-slate-900/40 dark:backdrop-blur-xl">
              
              {/* Dynamic Content Transitions injected here */}
              <div className="animate-in fade-in duration-200">
                {renderSection()}
              </div>

            </div>
          </div>

        </div>
      </div>
    </MainLayout>
  );
};