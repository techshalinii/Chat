import { create } from "zustand";

interface Chat {
  id: string;
  name: string;
  avatar?: string;
  latestMessage?: string;
}

interface ChatStore {
  chats: Chat[];
  selectedChat: Chat | null;
  setChats: (chats: Chat[]) => void;
  selectChat: (chat: Chat) => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  chats: [],
  selectedChat: null,
  setChats: (chats) => set({ chats }),
  selectChat: (chat) => set({ selectedChat: chat }),
}));
