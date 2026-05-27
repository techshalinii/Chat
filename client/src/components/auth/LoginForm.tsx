import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, AlertCircle, ArrowRight } from "lucide-react";

import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { authApi } from "@/api/authApi";
import { useAuth } from "@/hooks/useAuth";

interface FormErrors {
  email?: string;
  password?: string;
  general?: string;
}

export const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    try {
      const response = await authApi.login({ email, password });

      if (response.token) {
        localStorage.setItem("authToken", response.token);
      }

      if (response.user) {
        login(response.user);
      }

      navigate("/chat");
    } catch (error: any) {
      setErrors({
        general:
          error.response?.data?.message ||
          "Login failed. Please check your credentials.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {/* Error Message */}
      {errors.general && (
        <div className="flex items-start gap-3 rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-rose-50 dark:bg-rose-950/20 p-4">
          <div className="mt-0.5 text-rose-500">
            <AlertCircle size={18} />
          </div>

          <p className="text-sm leading-relaxed text-rose-700 dark:text-rose-300">
            {errors.general}
          </p>
        </div>
      )}

      {/* Inputs */}
      <div className="space-y-5">
        
        <div className="relative">
          <div className="pointer-events-none absolute left-3 top-[38px] z-10 text-slate-400">
            <Mail size={18} />
          </div>

          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);

              if (errors.email) {
                setErrors({ ...errors, email: undefined });
              }
            }}
            error={errors.email}
            label="Email"
            className="pl-10"
          />
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute left-3 top-[38px] z-10 text-slate-400">
            <Lock size={18} />
          </div>

          <Input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);

              if (errors.password) {
                setErrors({ ...errors, password: undefined });
              }
            }}
            error={errors.password}
            label="Password"
            className="pl-10"
          />
        </div>
      </div>

      {/* Forgot Password */}
      <div className="flex items-center justify-end">
        <Link
          to="/forgot-password"
          className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          Forgot password?
        </Link>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        fullWidth
        isLoading={isLoading}
        className="h-11 rounded-xl text-sm font-medium"
      >
        <span className="flex items-center justify-center gap-2">
          Sign In
          {!isLoading && <ArrowRight size={16} />}
        </span>
      </Button>

      {/* Footer */}
      <p className="text-center text-sm text-slate-500 dark:text-slate-400">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          className="font-semibold text-slate-900 transition-colors hover:opacity-70 dark:text-white"
        >
          Create account
        </Link>
      </p>
    </form>
  );
};