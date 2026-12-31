import { authClient } from "./auth-client";

export interface Meta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

let cached: { token: string; expires: number } | null = null;
export const clearToken = () => {
  cached = null;
};

const getToken = async () => {
  if (cached && cached.expires > Date.now()) return cached.token;
  const { data } = await authClient.token();
  // Tokens last 15 minutes, so refresh a little earlier
  cached = data ? { token: data.token, expires: Date.now() + 10 * 60 * 1000 } : null;
  return cached?.token;
};

export async function api<T>(path: string, options: RequestInit & { auth?: boolean } = {}) {
  const { auth, ...init } = options;
  const headers = new Headers(init.headers);

  if (init.body && !(init.body instanceof FormData)) headers.set("Content-Type", "application/json");
  if (auth) {
    const token = await getToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`/api/v1${path}`, { ...init, headers });
  const body = await response.json().catch(() => null);

  if (!response.ok || !body?.success) {
    if (response.status === 401) clearToken();
    const detail = body?.errors?.[0]?.message;
    throw new ApiError(response.status, detail ?? body?.message ?? "Something went wrong");
  }
  return body as { data: T; meta?: Meta; message: string };
}