"use server";
import { UserStockNotificationApiInterface } from "@/services/types/ProfileInterface";
import { authApi } from "../config";
import { safeAction } from "../safeAction";

const prefix = "/profile";

export const userStockNotificationApi = async (productItem: number) => {
  return safeAction(async () => {
    const response = await authApi.get<UserStockNotificationApiInterface>(
      `${prefix}/stock-notifications/${productItem}`,
      {
        next: { revalidate: 0 },
      },
    );
    return response.data;
  });
};

export const addToStockNotification = async (productItem: number) => {
  return safeAction(async () => {
    const response = await authApi.post(
      `${prefix}/stock-notifications/${productItem}`,
      {
        next: { revalidate: 0 },
      },
    );
    return response;
  });
};
export const removeStockNotification = async (productItem: number) => {
  return safeAction(async () => {
    const response = await authApi.delete(
      `${prefix}/stock-notifications/${productItem}`,
      {
        next: { revalidate: 0 },
      },
    );
    return response;
  });
};
