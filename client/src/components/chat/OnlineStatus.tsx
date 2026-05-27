import React from "react";

interface OnlineStatusProps {
  isOnline: boolean;
}

export const OnlineStatus: React.FC<OnlineStatusProps> = ({ isOnline }) => {
  return (
    <span
      className={`w-3 h-3 rounded-full ${isOnline ? "bg-green-500" : "bg-gray-400"}`}
      title={isOnline ? "Online" : "Offline"}
    />
  );
};
