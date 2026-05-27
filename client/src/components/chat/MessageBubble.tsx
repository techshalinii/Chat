import React from "react";

interface MessageBubbleProps {
  text: string;
  isOwn: boolean;
  timestamp?: string;
  avatar?: string;
  senderName?: string;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  text,
  isOwn,
  timestamp,
  avatar,
  senderName,
}) => {
  return (
    <div
      className={`flex w-full items-end gap-3 ${
        isOwn ? "justify-end" : "justify-start"
      }`}
    >
      {/* Avatar Container */}
      {!isOwn && (
        <div className="h-8 w-8 shrink-0 select-none overflow-hidden rounded-full border border-slate-200 bg-slate-100 shadow-sm dark:border-white/10 dark:bg-slate-900">
          {avatar ? (
            <img
              src={avatar}
              alt={`${senderName || "User"}'s avatar`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-400">
              {senderName ? senderName.charAt(0).toUpperCase() : "?"}
            </div>
          )}
        </div>
      )}

      {/* Message Content Wrapper */}
      <div
        className={`flex max-w-[75%] flex-col sm:max-w-md md:max-w-lg ${
          isOwn ? "items-end" : "items-start"
        }`}
      >
        {/* Sender Label */}
        {!isOwn && senderName && (
          <span className="mb-1.5 ml-1 text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
            {senderName}
          </span>
        )}

        {/* Dynamic Bubble Design */}
        <div
          className={`relative overflow-hidden px-4 py-2.5 shadow-sm transition-all duration-200 ${
            isOwn
              ? "rounded-2xl rounded-tr-xs bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-950/10"
              : "rounded-2xl rounded-tl-xs border border-slate-200/60 bg-white text-slate-900 dark:border-white/5 dark:bg-slate-900/60 dark:text-slate-100 backdrop-blur-md"
          }`}
        >
          {/* Subtle Ambient Overlay for Own Messages */}
          {isOwn && (
            <div className="absolute inset-0 bg-white/[0.03] pointer-events-none" aria-hidden="true" />
          )}

          {/* Secure text formatting layout */}
          <p className="relative z-10 whitespace-pre-wrap break-words [word-break:break-word] text-sm leading-relaxed tracking-normal">
            {text}
          </p>
        </div>

        {/* Timestamp Tracking */}
        {timestamp && (
          <span
            className={`mt-1.5 px-1.5 text-[10px] font-medium uppercase tracking-wider ${
              isOwn
                ? "text-right text-slate-500 dark:text-slate-500"
                : "text-left text-slate-400 dark:text-slate-500"
            }`}
          >
            {timestamp}
          </span>
        )}
      </div>
    </div>
  );
};