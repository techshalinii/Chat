import React from "react";
import { MainLayout } from "@/layouts/MainLayout";
import { ProfileCard } from "@/components/profile/ProfileCard";

export const ProfilePage: React.FC = () => {
  return (
    <MainLayout>
      <div className="p-6">
        <ProfileCard
          username="John Doe"
          email="john@example.com"
          bio="Welcome to my chat profile"
        />
      </div>
    </MainLayout>
  );
};
