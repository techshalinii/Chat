import axios from "@/lib/axios";
import type { IChatResponse, ICreateChatRequest } from "@/types/chat.types";

export const chatApi = {
  // Get all chats for the logged-in user
  getUserChats: async (userId: string): Promise<{ success: boolean; chats: IChatResponse[] }> => {
    const response = await axios.get(`/chats/user/${userId}`);
    return response.data;
  },

  createChat: async (data: ICreateChatRequest): Promise<{ success: boolean; chat: IChatResponse }> => {
    const response = await axios.post("/chats", data);
    return response.data;
  },

  getChat: async (chatId: string): Promise<{ success: boolean; chat: IChatResponse }> => {
    const response = await axios.get(`/chats/${chatId}`);
    return response.data;
  },

  deleteChat: async (chatId: string): Promise<void> => {
    await axios.delete(`/chats/${chatId}`);
  },
};
