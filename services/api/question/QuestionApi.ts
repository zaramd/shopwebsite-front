"use server";
import { authApi } from "../config";
import { safeAction } from "../safeAction";

const prefix = "/profile/questions";

export interface StoreQuestionInterface {
  product_id: number;
  body: string;
}

interface StoreReplyInterface {
  body: string;
}

export const StoreQuestionApi = async (data: StoreQuestionInterface) => {
  return safeAction(async () => {
    await authApi.post(`${prefix}`, data);
    return true;
  });
};

export const StoreReplyApi = async (
  questionId: number,
  data: StoreReplyInterface,
) => {
  return safeAction(async () => {
    const response = await authApi.post(
      `${prefix}/${questionId}/reply-question`,
      data,
    );
    return true;
  });
};
