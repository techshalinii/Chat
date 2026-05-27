import axios from "@/lib/axios";

export const messageService = {
  getMessages: async (chatId: string) => {
    const response = await axios.get(`/message/${chatId}`);
    return response.data;
  },

  sendMessage: async (chatId: string, text: string) => {
    const response = await axios.post("/message", { chatId, text });
    return response.data;
  },

  deleteMessage: async (messageId: string) => {
    await axios.delete(`/message/${messageId}`);
  },
};
