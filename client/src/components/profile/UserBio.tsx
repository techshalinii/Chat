import React from "react";
import { Quote } from "lucide-react";

interface UserBioProps {
  bio?: string;
}

export const UserBio: React.FC<
  UserBioProps
> = ({ bio }) => {
  if (!bio) return null;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/70 p-5 shadow-sm backdrop-blur-xl dark:border-white/5 dark:bg-white/[0.03]">
      
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-500/10 blur-3xl" />

      {/* Quote Icon */}
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20">
        <Quote size={18} />
      </div>

      {/* Bio */}
      <p className="relative z-10 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
        {bio}
      </p>
    </div>
  );
};