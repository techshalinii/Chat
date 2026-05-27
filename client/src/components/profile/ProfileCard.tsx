import React from "react";
import {
  Mail,
  MapPin,
  Calendar,
  Edit3,
} from "lucide-react";

import { Avatar } from "@/components/ui/Avatar";

interface ProfileCardProps {
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  location?: string;
  joinedDate?: string;

  stats?: {
    label: string;
    value: string | number;
  }[];

  onEdit?: () => void;
  onShare?: () => void;
}

export const ProfileCard: React.FC<
  ProfileCardProps
> = ({
  username,
  email,
  avatar,
  bio,
  location,
  joinedDate,
  stats = [],
  onEdit,
  onShare,
}) => {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 shadow-xl backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950/70">
      
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        
        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="absolute bottom-[-60px] left-[-60px] h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      {/* Cover */}
      <div className="relative h-36 bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600">
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/10" />

        {/* Edit */}
        {onEdit && (
          <button
            onClick={onEdit}
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-white backdrop-blur-xl transition-all duration-200 hover:scale-105 hover:bg-white/20"
          >
            <Edit3 size={18} />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="relative px-6 pb-6">
        
        {/* Avatar */}
        <div className="-mt-16 flex justify-center">
          
          <div className="relative">
            <Avatar
              src={avatar}
              alt={username}
              size="lg"
              className="h-32 w-32 rounded-3xl border-4 border-white object-cover shadow-2xl dark:border-slate-950"
            />

            {/* Online Dot */}
            <span className="absolute bottom-3 right-3 h-5 w-5 rounded-full border-4 border-white bg-emerald-500 shadow-lg dark:border-slate-950" />
          </div>
        </div>

        {/* User Info */}
        <div className="mt-5 text-center">
          
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {username}
          </h2>

          {/* Tags */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-600 dark:bg-white/5 dark:text-slate-300">
              <Mail size={14} />
              <span className="truncate">
                {email}
              </span>
            </div>

            {location && (
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-600 dark:bg-white/5 dark:text-slate-300">
                <MapPin size={14} />
                {location}
              </div>
            )}

            {joinedDate && (
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-600 dark:bg-white/5 dark:text-slate-300">
                <Calendar size={14} />
                {joinedDate}
              </div>
            )}
          </div>

          {/* Bio */}
          {bio && (
            <div className="mt-6 rounded-2xl border border-slate-200/70 bg-slate-50/80 p-5 dark:border-white/5 dark:bg-white/[0.03]">
              
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {bio}
              </p>
            </div>
          )}
        </div>

        {/* Dynamic Stats */}
        {stats.length > 0 && (
          <div
            className={`mt-6 grid gap-3 ${
              stats.length === 1
                ? "grid-cols-1"
                : stats.length === 2
                ? "grid-cols-2"
                : "grid-cols-2 sm:grid-cols-3"
            }`}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/70 bg-white/70 p-4 text-center shadow-sm backdrop-blur-xl dark:border-white/5 dark:bg-white/[0.03]"
              >
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {stat.value}
                </h3>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Actions */}
        {(onShare || onEdit) && (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            
            {onShare && (
              <button
                onClick={onShare}
                className="flex h-12 flex-1 items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition-all duration-200 hover:bg-slate-50 dark:border-white/5 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.05]"
              >
                Share Profile
              </button>
            )}

            {onEdit && (
              <button
                onClick={onEdit}
                className="flex h-12 flex-1 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-200 hover:scale-[1.02] hover:shadow-violet-500/30"
              >
                Edit Profile
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};