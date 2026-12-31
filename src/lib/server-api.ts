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