import axiosClient from "@/lib/axios-client";

import type { ApiResponse } from "@/types/api-response";
import { UploadImageData } from "./media.types";

// Upload Image
export const uploadImage = async (
  file: File,
): Promise<ApiResponse<UploadImageData>> => {
  const formData = new FormData();
  formData.append("image", file);

  const { data } = await axiosClient.post("/media/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return data;
};
