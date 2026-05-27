import React, { useState } from "react";
import { Mail } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export const ForgotPasswordForm: React.FC = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle forgot password
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {/* Info Box */}
      <div className="flex items-start gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900">
          <Mail size={18} />
        </div>

        <div>
          <h3 className="text-sm font-medium text-slate-900 dark:text-white">
            Forgot your password?
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Enter your email address and we’ll send you a reset link.
          </p>
        </div>
      </div>

      {/* Input */}
      <div className="space-y-2">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          label="Email Address"
        />
      </div>

      {/* Button */}
      <Button
        type="submit"
        className="h-11 w-full rounded-xl text-sm font-medium"
      >
        Send Reset Link
      </Button>
    </form>
  );
};