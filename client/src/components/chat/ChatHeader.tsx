import React from "react";
import {
  MoreVertical,
  Phone,
  Video,
} from "lucide-react";

import { Avatar } from "@/components/ui/Avatar";

interface ChatHeaderProps {
  name: string;
  avatar?: string;
  isOnline?: boolean;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  name,
  avatar,
  isOnline,
}) => {
  return (
    <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 px-4 py-3 backdrop-blur-xl sm:px-6">
      
      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3">
        
        {/* Avatar */}
        <div className="relative shrink-0">
          <Avatar
            src={avatar}
            alt={name}
            className="h-11 w-11 rounded-full ring-2 ring-white dark:ring-slate-900"
          />

          {isOnline && (
            <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-950" />
          )}
        </div>

        {/* User Info */}
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
            {name}
          </h3>

          <p
            className={`text-xs ${
              isOnline
                ? "text-emerald-500"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {isOnline ? "Active now" : "Offline"}
          </p>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-1 sm:gap-2">
        
        <button
          className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          type="button"
        >
          <Phone size={18} />
        </button>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          type="button"
        >
          <Video size={18} />
        </button>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          type="button"
        >
          <MoreVertical size={18} />
        </button>
      </div>
    </div>
  );
};