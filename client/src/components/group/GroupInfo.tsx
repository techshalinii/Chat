import React from "react";
import {
  Users,
  ShieldCheck,
} from "lucide-react";

interface GroupInfoProps {
  name: string;
  memberCount: number;
  description?: string;
}

export const GroupInfo: React.FC<
  GroupInfoProps
> = ({
  name,
  memberCount,
  description,
}) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 dark:border-slate-800 dark:bg-slate-900">
      
      {/* Header */}
      <div className="flex items-start gap-4">
        
        {/* Group Icon */}
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20">
          <Users size={24} />
        </div>

        {/* Group Details */}
        <div className="min-w-0 flex-1">
          
          <div className="flex items-center gap-2">
            <h3 className="truncate text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {name}
            </h3>

            <ShieldCheck
              size={16}
              className="shrink-0 text-emerald-500"
            />
          </div>

          <div className="mt-1 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <Users size={12} />
              {memberCount}{" "}
              {memberCount === 1
                ? "member"
                : "members"}
            </span>
          </div>

          {/* Optional Description */}
          {description && (
            <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
        
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Group conversation
        </p>

        <div className="flex -space-x-2">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-7 w-7 rounded-full border-2 border-white bg-gradient-to-br from-violet-500 to-indigo-500 dark:border-slate-900"
            />
          ))}
        </div>
      </div>
    </div>
  );
};