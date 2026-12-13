"use server";
import { cookies } from "next/headers";
import { api, authApi } from "../config";
import {
  CodeCheckInterface,
  MobileCheckInterface,
} from "../../types/UserInterface";
import { safeAction } from "../safeAction";

const prefix = "/auth";

export const mobileCheckApi = async (data: { mobile_number: number }) => {
  return safeAction(async () => {
    const response = await api.post<MobileCheckInterface>(
      `${prefix}/mobile/check`,
      data,
    );

    return response.data;
  });
};

export const mobileCodeCheckApi = async (data: {
  mobile_number: number;
  otp: number;
}) => {
  return safeAction(async () => {
    const response = await api.post<CodeCheckInterface>(
      `${prefix}/otp/check`,
      data,
      { requiresCartToken: true },
    );
    // TODO: turn secure to true on for server
    const cookieStore = await cookies();

    cookieStore.set("token", response.data.access_token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
    });
    return true;
  });
};
export const resendCodeApi = async (data: { mobile_number: number }) => {
  return safeAction(async () => {
    const response = await api.post<MobileCheckInterface>(
      `${prefix}/otp/check`,
      data,
    );

    return response;
  });
};

export const logoutApi = async () => {
  const cookieStore = await cookies();
  cookieStore.delete("token");
  cookieStore.delete("cartToken");
};
