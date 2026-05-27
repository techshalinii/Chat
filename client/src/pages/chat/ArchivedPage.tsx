import React from "react";
import { MainLayout } from "@/layouts/MainLayout";
import { EmptyState } from "@/components/ui/EmptyState";

export const ArchivedPage: React.FC = () => {
  return (
    <MainLayout>
      <EmptyState
        title="No Archived Chats"
        description="Archived chats will appear here"
      />
    </MainLayout>
  );
};
