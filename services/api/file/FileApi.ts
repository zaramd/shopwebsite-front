"use server";
import { MediaInterface } from "@/services/types";
import { authApi, uploadApi } from "../config";
import { safeAction } from "../safeAction";

const prefix = "/files";

export interface getUploadedFileInterface {
  data: {
    media: MediaInterface;
  };
}

export const uploadFileApi = async (file: FormData) => {
  return safeAction(async () => {
    const response = await uploadApi.post<getUploadedFileInterface>(
      `${prefix}/upload`,
      file,
    );
    return response.data;
  });
};
