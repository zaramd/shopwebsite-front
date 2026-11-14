import { cookies } from "next/headers";
import { redirect } from "next/navigation";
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
//  revalidate ==> s=>seconds
interface FetchOptions extends RequestInit {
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

async function baseFetch<T>(
  endpoint: string,
  options: FetchOptions = {},
): Promise<T> {
  const {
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

  const url = buildUrl(`${apiUrl}${endpoint}`, params);

  const response = await fetch(url, {
    ...restOptions,
    headers: finalHeaders,
  });

  if (response.status >= 200 && response.status < 400) {
    const data = await response.json().catch(() => null);
    await showResponse(response.status, data);
    return data as T;
  }

  const errorData: ErrorResponse = await response.json().catch(() => ({}));
  await showError(response.status, errorData);
  throw { status: response.status, ...errorData };
}

export const api = {
  get: <T>(endpoint: string, options?: FetchOptions) =>
    baseFetch<T>(endpoint, { ...options, method: "GET" }),
  post: <T>(endpoint: string, body?: unknown, options?: FetchOptions) =>
    baseFetch<T>(endpoint, {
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
    baseFetch<T>(endpoint, { ...options, method: "GET", requiresAuth: true }),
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

const showResponse = async (status: number, data: any) => {
  const messages: string[] = [];

  switch (status) {
    case 401:
      await logoutApi();
      redirect("/login");
      break;
    case 200:
    case 201:
      if (data?.message) {
        messages.push(data.message);
      }
      break;
    default:
      messages.push(`Error ${status}`);
      break;
  }
  // messages.map((message) => toast.success(message));
};

const showError = async (status: number, data: ErrorResponse) => {
  const messages: string[] = [];

  switch (status) {
    case 422:
      if (data?.error) {
        messages.push(String(data.error));
      }
      if (data?.errors) {
        const text = Object.values(data.errors);
        text.forEach((t) => {
          messages.push(String(t));
        });
      }
      break;
    case 400:
      if (data?.error) {
        messages.push(String(data.error));
      }
      messages.push(data?.message ?? `Error ${status}`);
      break;
    case 401:
      await logoutApi();
      redirect("/login");
      break;
    case 402:
      if (data?.message) {
        messages.push(data.message);
      }
      break;
    case 403:
      if (codeAlreadyExist(status)) return;
      messages.push(data?.message ?? "Unauthorized");
      break;
    case 419:
      if (codeAlreadyExist(status)) return;
      messages.push(data?.message ?? `Error ${status}`);
      break;
    case 409:
      if (codeAlreadyExist(status)) return;
      messages.push(data?.message ?? `Error ${status}`);
      break;
    case 413:
      if (codeAlreadyExist(status)) return;
      messages.push(data?.message ?? "Entity is too big");
      break;
    default:
      break;
  }

  statusCodesErrors.push(status);
  clearStatusCodesErrors();
  // messages.map((message) => toast.error(message));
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
