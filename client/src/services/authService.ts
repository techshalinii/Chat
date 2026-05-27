import axios from "@/lib/axios";
import type { ILoginRequest, IRegisterRequest } from "@/types/auth.types";

export const authService = {
  login: async (credentials: ILoginRequest) => {
    const response = await axios.post("/auth/login", credentials);
    if (response.data.token) {
      localStorage.setItem("authToken", response.data.token);
    }
    return response.data;
  },

  register: async (data: IRegisterRequest) => {
    const response = await axios.post("/auth/register", data);
    if (response.data.token) {
      localStorage.setItem("authToken", response.data.token);
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem("authToken");
  },

  getToken: () => localStorage.getItem("authToken"),
};
