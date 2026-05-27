import React from "react";

interface MessageBubbleProps {
  text: string;
  isOwn: boolean;
  timestamp?: string;
  avatar?: string;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ text, isOwn, timestamp, avatar }) => {
  return (
    <div className={`flex items-end space-x-2 ${isOwn ? "justify-end" : "justify-start"}`}>
      {!isOwn && (
        <div className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0 flex items-center justify-center overflow-hidden">
          {avatar ? (
            <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
          ) : (
            <span className="text-xs font-bold text-slate-500">?</span>
          )}
        </div>
      )}
      <div
        className={`max-w-xs px-4.5 py-2.5 rounded-2xl ${
          isOwn 
            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-sm shadow-md shadow-blue-500/5" 
            : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-bl-sm border border-slate-200/30 dark:border-slate-800/80"
        }`}
      >
        <p className="text-sm leading-relaxed">{text}</p>
        {timestamp && (
          <p className="text-[10px] mt-1.5 text-right opacity-75 font-medium">
            {timestamp}
          </p>
        )}
      </div>
    </div>
  );
};
