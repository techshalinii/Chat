import React from "react";

interface ChatContainerProps {
  children: React.ReactNode;
}

export const ChatContainer: React.FC<ChatContainerProps> = ({ children }) => {
  return <div className="flex-1 flex flex-col overflow-hidden">{children}</div>;
};
