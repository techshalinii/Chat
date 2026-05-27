import React from "react";
import { MessagesSquare } from "lucide-react";

interface MessageListProps {
  children: React.ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
}

export const MessageList: React.FC<
  MessageListProps
> = ({
  children,
  emptyTitle = "No messages yet",
  emptyDescription = "Start the conversation by sending a message.",
}) => {
  const hasMessages = React.Children.count(
    children
  ) > 0;

  return (
    <div className="relative flex-1 overflow-hidden bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900">
      
      {/* Background Pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Scroll Area */}
      <div className="relative z-10 flex h-full flex-col overflow-y-auto px-3 py-4 sm:px-5 sm:py-5">
        
        {hasMessages ? (
          <div className="flex flex-col gap-4">
            {children}
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            
            {/* Empty State Icon */}
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <MessagesSquare
                size={34}
                className="text-slate-400"
              />
            </div>

            {/* Empty State Text */}
            <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
              {emptyTitle}
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {emptyDescription}
            </p>
          </div>
        )}
      </div>

      {/* Top Fade */}
      <div className="pointer-events-none absolute left-0 top-0 h-10 w-full bg-gradient-to-b from-white to-transparent dark:from-slate-950" />

      {/* Bottom Fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-10 w-full bg-gradient-to-t from-slate-50 to-transparent dark:from-slate-900" />
    </div>
  );
};