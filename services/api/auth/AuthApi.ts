"use server";
import { cookies } from "next/headers";
import { authApi } from "../config";
import {
  CodeCheckInterface,
  MobileCheckInterface,
} from "../../types/UserInterface";
import { safeAction } from "../safeAction";

const prefix = "/auth";

export const mobileCheckApi = async (data: { mobile_number: number }) => {
  return safeAction(async () => {
    const response = await authApi.post<MobileCheckInterface>(
      `${prefix}/mobile/check`,
      data,
    );

    return response.data;
  });
};

export const mobileCodeCheckApi = async (data: {
  mobile_number:number;
  otp: number;
}) => {
  return safeAction(async () => {
    const response = await authApi.post<CodeCheckInterface>(
      `${prefix}/otp/check`,
      data,
    );
    // TODO: turn secure to true on for server
    (await cookies()).set("token", response.data.access_token, {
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
    const response = await authApi.post<MobileCheckInterface>(
      `${prefix}/otp/check`,
      data,
    );

    return response;
  });
};

export const logoutApi = async () => {
  const cookieStore = await cookies();
  cookieStore.delete("token");
};
