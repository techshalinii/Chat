import axios from "@/lib/axios";
import type { ILoginRequest, IRegisterRequest, IAuthResponse } from "@/types/auth.types";

export const authApi = {
  login: async (data: ILoginRequest): Promise<IAuthResponse> => {
    const response = await axios.post("/auth/login", data);
    return response.data;
  },

  register: async (data: IRegisterRequest): Promise<IAuthResponse> => {
    const response = await axios.post("/auth/register", data);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await axios.post("/auth/logout");
  },

  me: async (): Promise<IAuthResponse> => {
    const response = await axios.get("/auth/me");
    return response.data;
  },
};
