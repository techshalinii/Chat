import React from "react";
import { MainLayout } from "@/layouts/MainLayout";
import { ChatContainer } from "@/components/chat/ChatContainer";

export const GroupChatPage: React.FC = () => {
  return (
    <MainLayout>
      <ChatContainer>
        <div className="flex-1 flex items-center justify-center text-gray-500">
          Group Chat
        </div>
      </ChatContainer>
    </MainLayout>
  );
};
