import { cookies } from "next/headers";
import "server-only";

export function withQuery(
  current: Record<string, string | string[] | undefined>,
  updates: Record<string, string | number | string[] | null>,
) {
  const params = new URLSearchParams();

  Object.entries(current).forEach(([key, value]) => {
    if (value === undefined) return;
    if (Array.isArray(value)) value.forEach((v) => params.append(key, v));
    else params.set(key, value);
  });
  Object.entries(updates).forEach(([key, value]) => {
    if (value === "" || value === null) params.delete(key);
    if (Array.isArray(value)) value.forEach((v) => params.append(key, v));
    else params.set(key, String(value));
  });

  const queries = params.toString();
  return queries ? `?${queries}` : "?";
}

export async function useIsLoggedIn() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  // console.log(token);
  return !!token;
}
export async function userHasCartToken() {
  const cookieStore = await cookies();
  const cartTolen = cookieStore.get("cartToken")?.value;
  // console.log("cart token", cartTolen);
  return !!cartTolen;
}
