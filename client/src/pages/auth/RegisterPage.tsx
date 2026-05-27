import React from "react";
import { AuthLayout } from "@/layouts/AuthLayout";
import { AuthCard } from "@/components/auth/AuthCard";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const RegisterPage: React.FC = () => {
  return (
    <AuthLayout>
      <AuthCard title="Get Started" subtitle="Create a new account to join the chat">
        <RegisterForm />
      </AuthCard>
    </AuthLayout>
  );
};
