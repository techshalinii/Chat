import React from "react";

interface ChatLayoutProps {
  children: React.ReactNode;
}

export const ChatLayout: React.FC<ChatLayoutProps> = ({ children }) => {
  return <div className="flex-1 flex flex-col h-screen">{children}</div>;
};
