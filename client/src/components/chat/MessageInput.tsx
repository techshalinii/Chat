import React, { useRef, useState } from "react";
import {
  Send,
  Smile,
  Paperclip,
} from "lucide-react";

interface MessageInputProps {
  onSend: (text: string) => void;
}

export const MessageInput: React.FC<
  MessageInputProps
> = ({ onSend }) => {
  const [message, setMessage] = useState("");

  const textareaRef =
    useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (!message.trim()) return;

    onSend(message.trim());

    setMessage("");

    if (textareaRef.current) {
      textareaRef.current.style.height =
        "52px";
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      handleSend();
    }
  };

  return (
    <div className="border-t border-slate-200 bg-white/90 px-3 py-3 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90 sm:px-5">
      
      <div className="flex items-end gap-3">
        
        {/* Input Container */}
        <div className="flex flex-1 items-end gap-2 rounded-3xl border border-slate-200 bg-slate-100 px-3 py-2 transition-all duration-200 focus-within:border-violet-400 focus-within:bg-white focus-within:shadow-lg focus-within:shadow-violet-500/5 dark:border-slate-800 dark:bg-slate-900 dark:focus-within:border-violet-500 dark:focus-within:bg-slate-900">
          
          {/* Emoji */}
          <button
            type="button"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-400 transition-all duration-200 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <Smile size={20} />
          </button>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            rows={1}
            placeholder="Type a message..."
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);

              e.target.style.height = "auto";

              e.target.style.height =
                Math.min(
                  e.target.scrollHeight,
                  140
                ) + "px";
            }}
            onKeyDown={handleKeyDown}
            className="max-h-36 flex-1 resize-none bg-transparent py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
            style={{ height: "52px" }}
          />

          {/* Attachment */}
          <button
            type="button"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-400 transition-all duration-200 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <Paperclip size={18} />
          </button>
        </div>

        {/* Send Button */}
        <button
          onClick={handleSend}
          disabled={!message.trim()}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20 transition-all duration-200 hover:scale-105 hover:shadow-violet-500/30 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
        >
          <Send
            size={18}
            className="translate-x-[1px]"
          />
        </button>
      </div>

      {/* Footer Hint */}
      <p className="mt-2 px-2 text-[11px] text-slate-500 dark:text-slate-500">
        Press Enter to send · Shift + Enter for
        new line
      </p>
    </div>
  );
};