import axios from "@/lib/axios";

export const chatService = {
  getChats: async () => {
    const response = await axios.get("/chat");
    return response.data;
  },

  getChat: async (chatId: string) => {
    const response = await axios.get(`/chat/${chatId}`);
    return response.data;
  },

  createChat: async (userId: string) => {
    const response = await axios.post("/chat", { userId });
    return response.data;
  },

  deleteChat: async (chatId: string) => {
    await axios.delete(`/chat/${chatId}`);
  },
};
