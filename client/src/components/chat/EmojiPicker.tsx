import React, { useEffect, useRef, useState } from "react";
import { Smile } from "lucide-react";

interface EmojiPickerProps {
  onSelectEmoji: (emoji: string) => void;
}

export const EmojiPicker: React.FC<
  EmojiPickerProps
> = ({ onSelectEmoji }) => {
  const [isOpen, setIsOpen] = useState(false);

  const pickerRef = useRef<HTMLDivElement>(null);

  const emojis = [
    "😀",
    "😂",
    "😍",
    "🥳",
    "🔥",
    "👍",
    "🎉",
    "✨",
    "💯",
    "❤️",
    "👏",
    "😎",
    "🤝",
    "😭",
    "😅",
    "🤖",
  ];

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (
      event: MouseEvent
    ) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(
          event.target as Node
        )
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  return (
    <div
      ref={pickerRef}
      className="relative"
    >
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-200 ${
          isOpen
            ? "bg-violet-500/15 text-violet-400"
            : "text-slate-400 hover:bg-white/5 hover:text-white"
        }`}
      >
        <Smile size={20} />
      </button>

      {/* Picker */}
      {isOpen && (
        <div className="absolute bottom-14 left-0 z-50 w-72 overflow-hidden rounded-3xl border border-white/10 bg-[#111827]/95 p-4 shadow-2xl backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-200">
          
          {/* Header */}
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">
              Emojis
            </h3>

            <span className="text-xs text-slate-500">
              {emojis.length} available
            </span>
          </div>

          {/* Emoji Grid */}
          <div className="grid grid-cols-4 gap-2">
            {emojis.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => {
                  onSelectEmoji(emoji);
                  setIsOpen(false);
                }}
                className="flex h-14 w-full items-center justify-center rounded-2xl text-2xl transition-all duration-150 hover:scale-110 hover:bg-white/5 active:scale-95"
              >
                {emoji}
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-3 border-t border-white/5 pt-3">
            <p className="text-center text-[11px] text-slate-500">
              Click an emoji to add it
            </p>
          </div>
        </div>
      )}
    </div>
  );
};