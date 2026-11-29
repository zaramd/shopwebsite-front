"use server";
import { StoreCommentInterface } from "@/services/types";
import { authApi } from "../config";
import { safeAction } from "../safeAction";

const prefix = "/profile/comments";

export const StoreCommentApi = async (data: StoreCommentInterface) => {
  return safeAction(async () => {
    await authApi.post(`${prefix}`, data);
    return true;
  });
};
