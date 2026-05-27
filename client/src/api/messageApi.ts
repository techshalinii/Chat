import axios from "@/lib/axios";
import type { IMessageResponse, ICreateMessageRequest } from "@/types/message.types";

export const messageApi = {
  getMessages: async (chatId: string): Promise<{ success: boolean; messages: IMessageResponse[] }> => {
    const response = await axios.get(`/messages/${chatId}`);
    return response.data;
  },

  sendMessage: async (data: ICreateMessageRequest): Promise<{ success: boolean; message: IMessageResponse }> => {
    const response = await axios.post("/messages", data);
    return response.data;
  },

  deleteMessage: async (messageId: string): Promise<void> => {
    await axios.delete(`/messages/${messageId}`);
  },

  markAsSeen: async (messageId: string): Promise<void> => {
    await axios.put(`/messages/seen/${messageId}`);
  },
};
