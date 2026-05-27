import axios from "@/lib/axios";
import type { IUploadResponse } from "@/types/api.types";

export const uploadApi = {
  uploadFile: async (file: File): Promise<IUploadResponse> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await axios.post("/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  uploadImage: async (file: File): Promise<IUploadResponse> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await axios.post("/upload/image", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },
};
