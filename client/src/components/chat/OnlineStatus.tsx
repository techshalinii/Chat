import React from "react";

interface OnlineStatusProps {
  isOnline: boolean;
  showLabel?: boolean;
}

export const OnlineStatus: React.FC<
  OnlineStatusProps
> = ({
  isOnline,
  showLabel = false,
}) => {
  return (
    <div
      className="flex items-center gap-2"
      title={isOnline ? "Online" : "Offline"}
    >
      {/* Status Dot */}
      <div className="relative flex items-center justify-center">
        
        {/* Pulse Effect */}
        {isOnline && (
          <span className="absolute h-3.5 w-3.5 animate-ping rounded-full bg-emerald-400 opacity-50" />
        )}

        {/* Main Dot */}
        <span
          className={`relative h-3 w-3 rounded-full border border-white dark:border-slate-900 ${
            isOnline
              ? "bg-emerald-500"
              : "bg-slate-400 dark:bg-slate-600"
          }`}
        />
      </div>

      {/* Optional Label */}
      {showLabel && (
        <span
          className={`text-xs font-medium ${
            isOnline
              ? "text-emerald-500"
              : "text-slate-500 dark:text-slate-400"
          }`}
        >
          {isOnline ? "Online" : "Offline"}
        </span>
      )}
    </div>
  );
};