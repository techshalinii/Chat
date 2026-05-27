import React, { useState } from "react";

interface EmojiPickerProps {
  onSelectEmoji: (emoji: string) => void;
}

export const EmojiPicker: React.FC<EmojiPickerProps> = ({ onSelectEmoji }) => {
  const [isOpen, setIsOpen] = useState(false);
  const emojis = ["😀", "😂", "😍", "🔥", "👍", "🎉", "✨", "💯"];

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)}>😀</button>
      {isOpen && (
        <div className="absolute bottom-10 left-0 bg-white border border-gray-200 rounded-lg p-2 shadow-lg">
          <div className="grid grid-cols-4 gap-2">
            {emojis.map((emoji) => (
              <button
                key={emoji}
                onClick={() => {
                  onSelectEmoji(emoji);
                  setIsOpen(false);
                }}
                className="text-2xl hover:bg-gray-100 p-1 rounded"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
