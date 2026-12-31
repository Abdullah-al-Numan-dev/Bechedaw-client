import type { Meta } from "./api";

// For server components only
export async function serverFetch<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${process.env.API_URL}/api/v1${path}`, { cache: "no-store" });
    if (!response.ok) return null;
    return (await response.json()).data as T;
  } catch {
    return null;
  }
}

export async function serverFetchPage<T>(path: string): Promise<{ data: T; meta: Meta } | null> {
  try {
    const response = await fetch(`${process.env.API_URL}/api/v1${path}`, { cache: "no-store" });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}