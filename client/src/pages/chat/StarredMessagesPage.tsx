import React from "react";
import { MainLayout } from "@/layouts/MainLayout";
import { EmptyState } from "@/components/ui/EmptyState";

export const StarredMessagesPage: React.FC = () => {
  return (
    <MainLayout>
      <EmptyState
        title="No Starred Messages"
        description="Star messages to save them here"
      />
    </MainLayout>
  );
};
