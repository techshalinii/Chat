import React from "react";
import { AuthLayout } from "@/layouts/AuthLayout";
import { AuthCard } from "@/components/auth/AuthCard";
import { LoginForm } from "@/components/auth/LoginForm";

export const LoginPage: React.FC = () => {
  return (
    <AuthLayout>
      <AuthCard title="Welcome Back" subtitle="Sign in to your account to continue">
        <LoginForm />
      </AuthCard>
    </AuthLayout>
  );
};
