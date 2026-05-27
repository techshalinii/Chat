import React, { useState } from "react";
import {
  Camera,
  Mail,
  User,
  FileText,
  Save,
} from "lucide-react";

import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface EditProfileProps {
  onSave: (data: any) => void;
}

export const EditProfile: React.FC<
  EditProfileProps
> = ({ onSave }) => {
  const [formData, setFormData] =
    useState({
      username: "",
      email: "",
      bio: "",
    });

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    onSave(formData);
  };

  const initials = formData.username
    ? formData.username
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  return (
    <div className="mx-auto w-full max-w-2xl">
      
      {/* Card */}
      <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 shadow-xl backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950/70">
        
        {/* Header */}
        <div className="relative overflow-hidden border-b border-slate-200/70 px-6 py-8 dark:border-white/5 sm:px-8">
          
          {/* Glow */}
          <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center text-center">
            
            {/* Avatar */}
            <div className="relative">
              
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 text-2xl font-bold text-white shadow-2xl shadow-violet-500/20">
                {initials}
              </div>

              {/* Upload */}
              <button
                type="button"
                className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900 text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-slate-800 dark:bg-white dark:text-slate-900"
              >
                <Camera size={16} />
              </button>
            </div>

            {/* Text */}
            <div className="mt-5">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Edit Profile
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Update your profile information and
                personalize your account.
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 px-6 py-6 sm:px-8 sm:py-8"
        >
          
          {/* Username */}
          <div className="relative">
            
            <div className="pointer-events-none absolute left-4 top-[42px] z-10 text-slate-400">
              <User size={18} />
            </div>

            <Input
              type="text"
              placeholder="Enter username"
              value={formData.username}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  username: e.target.value,
                })
              }
              label="Username"
              className="h-12 rounded-2xl pl-11 text-sm sm:text-base"
            />
          </div>

          {/* Email */}
          <div className="relative">
            
            <div className="pointer-events-none absolute left-4 top-[42px] z-10 text-slate-400">
              <Mail size={18} />
            </div>

            <Input
              type="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
              label="Email"
              className="h-12 rounded-2xl pl-11 text-sm sm:text-base"
            />
          </div>

          {/* Bio */}
          <div>
            
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Bio
            </label>

            <div className="relative">
              
              <div className="pointer-events-none absolute left-4 top-4 text-slate-400">
                <FileText size={18} />
              </div>

              <textarea
                placeholder="Tell people a little about yourself..."
                value={formData.bio}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    bio: e.target.value,
                  })
                }
                rows={5}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 pl-11 pr-4 pt-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-500/10 dark:border-white/5 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-violet-500 dark:focus:bg-white/[0.04]"
              />
            </div>

            <div className="mt-2 flex items-center justify-between">
              
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Share your interests and personality
              </p>

              <span className="text-xs text-slate-400">
                {formData.bio.length}/250
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            
            {/* Cancel */}
            <button
              type="button"
              className="flex h-12 flex-1 items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition-all duration-200 hover:bg-slate-50 dark:border-white/5 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.05]"
            >
              Cancel
            </button>

            {/* Save */}
            <Button
              type="submit"
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl text-sm font-semibold"
            >
              <Save size={18} />
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};