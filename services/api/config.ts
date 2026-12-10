import { cookies } from "next/headers";
import { logoutApi } from "./auth/AuthApi";

interface ErrorResponse {
  error?: string;
  errors?: {
    [key: string]: string[];
  };
  message?: string;
}

let statusCodesErrors: (number | string)[] = [];
let timeout: null | NodeJS.Timeout = null;
const apiUrl = process.env.NEXT_DEV_API;

const getAuthToken = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  return {
    token: token ? `Bearer ${token}` : "",
  };
};
const getCartToken = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get("cartToken")?.value;

  return {
    cartToken: token ?? "",
  };
};
//  revalidate unit ==> seconds
interface FetchOptions extends RequestInit {
  requiresCartToken?: boolean;
  requiresAuth?: boolean;
  isFormData?: boolean;
  params?: Record<string, string | number | boolean | undefined>;
  next?: { revalidate?: number | false; tags?: string[] };
}

function buildUrl(endpoint: string, params?: FetchOptions["params"]) {
  if (!params) return endpoint;

  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) {
      searchParams.append(key, String(value));
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `${endpoint}?${queryString}` : endpoint;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    public messages: string[],
    public errors?: Record<string, string[]>,
  ) {
    super(messages[0] ?? `Error ${status}`);
  }
}
const FALLBACK: Record<number, string> = {
  403: "Unauthorized",
  413: "Entity is too big",
  500: "Server Error",
};

async function baseFetch<T>(
  endpoint: string,
  options: FetchOptions = {},
): Promise<T> {
  const {
    requiresCartToken = false,
    requiresAuth = false,
    isFormData = false,
    params,
    headers,
    ...restOptions
  } = options;

  const finalHeaders: HeadersInit = {
    "X-Requested-With": "XMLHttpRequest",
    ...(!isFormData && { "Content-Type": "application/json" }),
    ...headers,
  };

  if (requiresAuth) {
    const { token } = await getAuthToken();
    (finalHeaders as Record<string, string>)["Authorization"] = token;
  }
  if (requiresCartToken) {
    const { cartToken } = await getCartToken();
    (finalHeaders as Record<string, string>)["user_cart_token"] = cartToken;
  }

  const url = buildUrl(`${apiUrl}${endpoint}`, params);

  const response = await fetch(url, {
    ...restOptions,
    headers: finalHeaders,
  });

  if (response.status >= 200 && response.status < 400) {
    return (await response.json().catch(() => null)) as T;
  }

  const errorData: ErrorResponse = await response.json().catch(() => ({}));
  if (response.status === 401) {
    await logoutApi();
  }
  throw new ApiError(
    response.status,
    getErrorMessages(response.status, errorData),
    errorData.errors,
  );
}

export const api = {
  get: <T>(endpoint: string, options?: FetchOptions) =>
    baseFetch<T>(endpoint, {
      requiresCartToken: false,
      ...options,
      method: "GET",
    }),
  post: <T>(endpoint: string, body?: unknown, options?: FetchOptions) =>
    baseFetch<T>(endpoint, {
      requiresCartToken: false,
      ...options,
      method: "POST",
      body: JSON.stringify(body),
    }),
  put: <T>(endpoint: string, body?: unknown, options?: FetchOptions) =>
    baseFetch<T>(endpoint, {
      ...options,
      method: "PUT",
      body: JSON.stringify(body),
    }),
  patch: <T>(endpoint: string, body?: unknown, options?: FetchOptions) =>
    baseFetch<T>(endpoint, {
      ...options,
      method: "PATCH",
      body: JSON.stringify(body),
    }),
  delete: <T>(endpoint: string, options?: FetchOptions) =>
    baseFetch<T>(endpoint, { ...options, method: "DELETE" }),
};

export const authApi = {
  get: <T>(endpoint: string, options?: FetchOptions) =>
    baseFetch<T>(endpoint, {
      ...options,
      method: "GET",
      requiresAuth: true,
    }),
  post: <T>(endpoint: string, body?: unknown, options?: FetchOptions) =>
    baseFetch<T>(endpoint, {
      ...options,
      method: "POST",
      body: JSON.stringify(body),
      requiresAuth: true,
    }),
  put: <T>(endpoint: string, body?: unknown, options?: FetchOptions) =>
    baseFetch<T>(endpoint, {
      ...options,
      method: "PUT",
      body: JSON.stringify(body),
      requiresAuth: true,
    }),
  patch: <T>(endpoint: string, body?: unknown, options?: FetchOptions) =>
    baseFetch<T>(endpoint, {
      ...options,
      method: "PATCH",
      body: JSON.stringify(body),
      requiresAuth: true,
    }),
  delete: <T>(endpoint: string, options?: FetchOptions) =>
    baseFetch<T>(endpoint, {
      ...options,
      method: "DELETE",
      requiresAuth: true,
    }),
};

export const uploadApi = {
  post: <T>(endpoint: string, formData: FormData, options?: FetchOptions) =>
    baseFetch<T>(endpoint, {
      ...options,
      method: "POST",
      body: formData,
      requiresAuth: true,
      isFormData: true,
    }),
};

export const storageApi = {
  get: <T>(endpoint: string, options?: FetchOptions) =>
    baseFetch<T>(endpoint, {
      ...options,
      method: "GET",
      requiresAuth: true,
      isFormData: true,
    }),
  post: <T>(endpoint: string, formData: FormData, options?: FetchOptions) =>
    baseFetch<T>(endpoint, {
      ...options,
      method: "POST",
      body: formData,
      requiresAuth: true,
      isFormData: true,
    }),
};

const getErrorMessages = (status: number, data: ErrorResponse) => {
  const messages: string[] = [];
  if (data.error) messages.push(data.error);
  if (data.errors) messages.push(...Object.values(data.errors).flat());
  if (!messages.length && data.message) messages.push(data.message);
  if (!messages.length) messages.push(FALLBACK[status] ?? `Error ${status}`);
  return messages;
};
const codeAlreadyExist = (code: number | string) => {
  return statusCodesErrors.filter((c) => c == code).length;
};

const clearStatusCodesErrors = () => {
  if (timeout) return;
  timeout = setTimeout(() => {
    statusCodesErrors = [];
    timeout = null;
  }, 10000);
};
