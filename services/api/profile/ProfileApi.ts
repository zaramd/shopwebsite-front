"use server";
import { authApi } from "../config";
import { safeAction } from "../safeAction";

const prefix = "/profile";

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
