import { toast } from "sonner";
import { api } from "./api";

export async function act(path: string, method: string, body?: object, done?: () => void) {
  try {
    const { message } = await api(path, { method, auth: true, body: body && JSON.stringify(body) });
    toast.success(message);
    done?.();
  } catch (error) {
    toast.error(error instanceof Error ? error.message : "Something went wrong");
  }
}
