import React from "react";
import {
  Crown,
  ShieldCheck,
  MoreHorizontal,
} from "lucide-react";

interface Member {
  id: string;
  name: string;
  avatar?: string;
  role?: "admin" | "moderator" | "member";
  isOnline?: boolean;
}

interface GroupMembersProps {
  members: Member[];
}

export const GroupMembers: React.FC<
  GroupMembersProps
> = ({ members }) => {
  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Members
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {members.length} participants
          </p>
        </div>

        <button className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white">
          <MoreHorizontal size={18} />
        </button>
      </div>

      {/* Members List */}
      <div className="space-y-2">
        {members.map((member) => (
          <div
            key={member.id}
            className="group flex items-center justify-between rounded-2xl px-3 py-3 transition-all duration-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
          >
            
            {/* Left */}
            <div className="flex min-w-0 items-center gap-3">
              
              {/* Avatar */}
              <div className="relative shrink-0">
                {member.avatar ? (
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="h-11 w-11 rounded-full object-cover ring-2 ring-white dark:ring-slate-900"
                  />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold text-white">
                    {getInitials(member.name)}
                  </div>
                )}

                {/* Online Status */}
                {member.isOnline && (
                  <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-900" />
                )}
              </div>

              {/* Info */}
              <div className="min-w-0">
                
                <div className="flex items-center gap-2">
                  <h4 className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {member.name}
                  </h4>

                  {/* Roles */}
                  {member.role === "admin" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700 dark:bg-amber-500/15 dark:text-amber-400">
                      <Crown size={10} />
                      Admin
                    </span>
                  )}

                  {member.role ===
                    "moderator" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-700 dark:bg-violet-500/15 dark:text-violet-400">
                      <ShieldCheck size={10} />
                      Mod
                    </span>
                  )}
                </div>

                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {member.isOnline
                    ? "Active now"
                    : "Offline"}
                </p>
              </div>
            </div>

            {/* Action */}
            <button className="opacity-0 transition-all duration-200 group-hover:opacity-100">
              <div className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-white">
                <MoreHorizontal size={16} />
              </div>
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
        
        <button className="flex w-full items-center justify-center rounded-2xl border border-dashed border-slate-300 px-4 py-3 text-sm font-medium text-slate-600 transition-all duration-200 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-600 dark:border-slate-700 dark:text-slate-400 dark:hover:border-violet-500 dark:hover:bg-violet-500/10 dark:hover:text-violet-400">
          Invite Members
        </button>
      </div>
    </div>
  );
};