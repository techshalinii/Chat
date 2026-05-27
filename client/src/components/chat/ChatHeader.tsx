import React from "react";
import { Avatar } from "@/components/ui/Avatar";

interface ChatHeaderProps {
  name: string;
  avatar?: string;
  isOnline?: boolean;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ name, avatar, isOnline }) => {
  return (
    <div className="border-b border-gray-200 p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Avatar src={avatar} alt={name} />
        <div>
          <h3 className="font-semibold">{name}</h3>
          {isOnline && <p className="text-xs text-green-600">Online</p>}
        </div>
      </div>
    </div>
  );
};
