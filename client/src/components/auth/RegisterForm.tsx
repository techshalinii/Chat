import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { authApi } from "@/api/authApi";
import { useAuth } from "@/hooks/useAuth";

interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  general?: string;
}

export const RegisterForm: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!formData.username) {
      newErrors.username = "Username is required";
    } else if (formData.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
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
      const response = await authApi.register({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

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
          "Registration failed. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (
    field: keyof typeof formData,
    value: string
  ) => {
    setFormData({ ...formData, [field]: value });

    if (errors[field as keyof FormErrors]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full space-y-5 sm:space-y-6"
    >
      {/* Error Message */}
      {errors.general && (
        <div className="flex items-start gap-3 rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-rose-50 dark:bg-rose-950/20 p-4">
          <AlertCircle
            size={18}
            className="mt-0.5 shrink-0 text-rose-500"
          />

          <p className="text-sm leading-relaxed text-rose-700 dark:text-rose-300">
            {errors.general}
          </p>
        </div>
      )}

      {/* Inputs */}
      <div className="space-y-4 sm:space-y-5">
        
        {/* Username */}
        <div className="relative">
          <div className="pointer-events-none absolute left-4 top-[42px] z-10 text-slate-400">
            <User size={18} />
          </div>

          <Input
            type="text"
            placeholder="john_doe"
            value={formData.username}
            onChange={(e) =>
              handleInputChange("username", e.target.value)
            }
            error={errors.username}
            label="Username"
            className="h-12 rounded-xl pl-11 text-sm sm:text-base"
          />
        </div>

        {/* Email */}
        <div className="relative">
          <div className="pointer-events-none absolute left-4 top-[42px] z-10 text-slate-400">
            <Mail size={18} />
          </div>

          <Input
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) =>
              handleInputChange("email", e.target.value)
            }
            error={errors.email}
            label="Email"
            className="h-12 rounded-xl pl-11 text-sm sm:text-base"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <div className="pointer-events-none absolute left-4 top-[42px] z-10 text-slate-400">
            <Lock size={18} />
          </div>

          <Input
            type="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={(e) =>
              handleInputChange("password", e.target.value)
            }
            error={errors.password}
            label="Password"
            className="h-12 rounded-xl pl-11 text-sm sm:text-base"
          />
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <div className="pointer-events-none absolute left-4 top-[42px] z-10 text-slate-400">
            <Lock size={18} />
          </div>

          <Input
            type="password"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={(e) =>
              handleInputChange(
                "confirmPassword",
                e.target.value
              )
            }
            error={errors.confirmPassword}
            label="Confirm Password"
            className="h-12 rounded-xl pl-11 text-sm sm:text-base"
          />
        </div>
      </div>

      {/* Password Hint */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
          Use at least 6 characters with a mix of letters and numbers for a
          secure password.
        </p>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        fullWidth
        isLoading={isLoading}
        className="h-12 rounded-xl text-sm font-medium sm:text-base"
      >
        <span className="flex items-center justify-center gap-2">
          Create Account
          {!isLoading && <ArrowRight size={16} />}
        </span>
      </Button>

      {/* Footer */}
      <p className="px-2 text-center text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-slate-900 transition-opacity hover:opacity-70 dark:text-white"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
};