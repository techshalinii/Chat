import React from "react";

interface MessageSkeletonProps {
  isOwn?: boolean;
}

export const MessageSkeleton: React.FC<
  MessageSkeletonProps
> = ({ isOwn = false }) => {
  return (
    <div
      className={`flex animate-pulse gap-3 ${
        isOwn
          ? "justify-end"
          : "justify-start"
      }`}
    >
      {/* Avatar */}
      {!isOwn && (
        <div className="h-10 w-10 shrink-0 rounded-full bg-slate-200 dark:bg-slate-800" />
      )}

      {/* Bubble */}
      <div
        className={`flex max-w-[75%] flex-col gap-2 ${
          isOwn
            ? "items-end"
            : "items-start"
        }`}
      >
        {/* Username */}
        {!isOwn && (
          <div className="h-3 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
        )}

        {/* Message Bubble */}
        <div
          className={`rounded-3xl px-4 py-4 ${
            isOwn
              ? "rounded-br-md bg-gradient-to-br from-violet-400/40 to-indigo-400/40"
              : "rounded-bl-md border border-slate-200/70 bg-white dark:border-slate-800 dark:bg-slate-900"
          }`}
        >
          <div className="space-y-2">
            <div className="h-3 w-52 rounded-full bg-slate-200 dark:bg-slate-700" />

            <div className="h-3 w-36 rounded-full bg-slate-200 dark:bg-slate-700" />
          </div>
        </div>

        {/* Timestamp */}
        <div className="h-2 w-12 rounded-full bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  );
};