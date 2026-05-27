import axios from "@/lib/axios";
import type { IUserResponse, IUpdateUserRequest } from "@/types/user.types";

export const userApi = {
  searchUsers: async (search: string): Promise<{ success: boolean; users: IUserResponse[] }> => {
    const response = await axios.get("/users/search", { params: { search } });
    return response.data;
  },

  getUser: async (userId: string): Promise<{ success: boolean; user: IUserResponse }> => {
    const response = await axios.get(`/users/${userId}`);
    return response.data;
  },

  updateUser: async (userId: string, data: IUpdateUserRequest): Promise<{ success: boolean; user: IUserResponse }> => {
    const response = await axios.put(`/users/${userId}`, data);
    return response.data;
  },

  deleteUser: async (userId: string): Promise<void> => {
    await axios.delete(`/users/${userId}`);
  },
};
