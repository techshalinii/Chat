import React from "react";
import { AppLayout } from "@/components/layout/AppLayout";

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return <AppLayout>{children}</AppLayout>;
};
