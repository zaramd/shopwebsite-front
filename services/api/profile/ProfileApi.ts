"use server";
import {
  UserStockNotificationApiInterface,
  UserWishlistApiInterface,
} from "@/services/types/ProfileInterface";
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

export const addToStockNotificationApi = async (productItem: number) => {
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
export const removeStockNotificationApi = async (productItem: number) => {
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

export const getIsInUserWishlistApi = async (productId: number) => {
  return safeAction(async () => {
    const response = await authApi.get<UserWishlistApiInterface>(
      `${prefix}/wishlists/${productId}/check`,
      {
        next: { revalidate: 0 },
      },
    );
    return response.data;
  });
};

export const addToWishlistApi = async (productId: number) => {
  return safeAction(async () => {
    const response = await authApi.post(
      `${prefix}/wishlists/${productId}/add`,
      {
        next: { revalidate: 0 },
      },
    );
    return response;
  });
};

export const removeWishlistApi = async (productId: number) => {
  return safeAction(async () => {
    const response = await authApi.delete(
      `${prefix}/wishlists/${productId}/remove`,
      {
        next: { revalidate: 0 },
      },
    );
    return response;
  });
};
