import React from "react";
import { AuthLayout } from "@/layouts/AuthLayout";
import { AuthCard } from "@/components/auth/AuthCard";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const ForgotPasswordPage: React.FC = () => {
  return (
    <AuthLayout>
      <AuthCard title="Forgot Password">
        <ForgotPasswordForm />
      </AuthCard>
    </AuthLayout>
  );
};
