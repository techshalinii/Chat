import React from "react";
import { MainLayout } from "@/layouts/MainLayout";
import { ThemeSettings } from "@/components/settings/ThemeSettings";
import { NotificationSettings } from "@/components/settings/NotificationSettings";
import { PrivacySettings } from "@/components/settings/PrivacySettings";

export const SettingsPage: React.FC = () => {
  return (
    <MainLayout>
      <div className="p-6 max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Settings</h1>
        <div className="space-y-8">
          <ThemeSettings />
          <NotificationSettings />
          <PrivacySettings />
        </div>
      </div>
    </MainLayout>
  );
};
