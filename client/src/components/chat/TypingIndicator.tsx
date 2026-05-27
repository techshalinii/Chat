import React from "react";

interface TypingIndicatorProps {
  username: string;
  avatar?: string;
}

export const TypingIndicator: React.FC<
  TypingIndicatorProps
> = ({ username, avatar }) => {
  return (
    <div className="flex items-end gap-2 animate-in fade-in duration-200">
      
      {/* Avatar */}
      <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-violet-500 to-indigo-600">
        {avatar ? (
          <img
            src={avatar}
            alt={username}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-bold text-white">
            {username.charAt(0).toUpperCase()}
          </div>
        )}
      </div>

      {/* Bubble */}
      <div className="flex items-center gap-3 rounded-3xl rounded-bl-md border border-slate-200/70 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        
        {/* Text */}
        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
          {username} is typing
        </span>

        {/* Animated Dots */}
        <div className="flex items-center gap-1">
          
          <span
            className="h-2 w-2 rounded-full bg-slate-400 animate-bounce"
            style={{ animationDelay: "0ms" }}
          />

          <span
            className="h-2 w-2 rounded-full bg-slate-400 animate-bounce"
            style={{ animationDelay: "150ms" }}
          />

          <span
            className="h-2 w-2 rounded-full bg-slate-400 animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      </div>
    </div>
  );
};