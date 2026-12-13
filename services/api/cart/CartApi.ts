"use server";
import { cookies } from "next/headers";
import { api, authApi } from "../config";
import { safeAction } from "../safeAction";
import { useIsLoggedIn, userHasCartToken } from "@/services/hooks/serverHooks";
import {
  AddToCartDataInterface,
  getCartsApiInterface,
} from "@/services/types/CartInterface";

const prefix = "/carts";
interface SetCartTokenInterface {
  data: {
    user_cart_token: string;
  };
}

export const setCartTokenApi = async () => {
  const isUserLoggedIn = await useIsLoggedIn();
  const isCartToken = await userHasCartToken();

  if (isUserLoggedIn || isCartToken) return;

  return safeAction(async () => {
    const response = await api.get<SetCartTokenInterface>(
      `${prefix}/set-token`,
      { requiresCartToken: true },
    );
    const cookieStore = await cookies();

    // TODO: turn secure to true on for server
    cookieStore.set("cartToken", response.data.user_cart_token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
    });
    return true;
  });
};

export const addToCartApi = async (data: AddToCartDataInterface) => {
  return safeAction(async () => {
    const response = await authApi.post<getCartsApiInterface>(
      `${prefix}`,
      data,
      {
        requiresCartToken: true,
      },
    );
    return response.data;
  });
};

export const getCartsApi = async () => {
  return safeAction(async () => {
    const response = await authApi.get<getCartsApiInterface>(prefix, {
      requiresCartToken: true,
    });
    console.log("log carts from api fn", response);
    return response.data;
  });
};
