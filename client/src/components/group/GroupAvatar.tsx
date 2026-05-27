import React from "react";
import { Users } from "lucide-react";

interface GroupAvatarProps {
  name: string;
  avatarUrl?: string;
  size?: "sm" | "md" | "lg";
}

export const GroupAvatar: React.FC<
  GroupAvatarProps
> = ({
  name,
  avatarUrl,
  size = "md",
}) => {
  const sizeClasses = {
    sm: {
      container: "h-9 w-9",
      text: "text-xs",
      icon: 14,
    },
    md: {
      container: "h-12 w-12",
      text: "text-sm",
      icon: 18,
    },
    lg: {
      container: "h-16 w-16",
      text: "text-lg",
      icon: 24,
    },
  };

  const initials = name
    .split(" ")
    .map((word) => word.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-2xl ring-2 ring-white dark:ring-slate-950 ${sizeClasses[size].container}`}
    >
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={name}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white shadow-lg shadow-violet-500/20">
          
          {/* Background Glow */}
          <div className="absolute inset-0 bg-white/5" />

          {/* Decorative Blur */}
          <div className="absolute -right-3 -top-3 h-10 w-10 rounded-full bg-white/10 blur-2xl" />

          {/* Icon */}
          <Users
            size={sizeClasses[size].icon}
            className="absolute opacity-10"
          />

          {/* Initials */}
          <span
            className={`relative z-10 font-bold tracking-wide ${sizeClasses[size].text}`}
          >
            {initials}
          </span>
        </div>
      )}

      {/* Online/Active Ring Effect */}
      <div className="absolute inset-0 rounded-2xl border border-white/10 dark:border-white/5" />
    </div>
  );
};