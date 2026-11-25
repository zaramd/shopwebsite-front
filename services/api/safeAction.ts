import "server-only";
import { ApiError } from "./config";

export type ActionResult<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      status: number;
      messages: string[];
      errors?: Record<string, string[]>;
    };

export async function safeAction<T>(
  fn: () => Promise<T>,
): Promise<ActionResult<T>> {
  try {
    return { success: true, data: await fn() };
  } catch (error) {
    const digest = (error as { digest?: unknown })?.digest;
    if (typeof digest === "string" && digest.startsWith("NEXT_")) throw error;
    if (error instanceof ApiError) {
      return {
        success: false,
        status: error.status,
        messages: error.messages,
        errors: error.errors,
      };
    }
    return { success: false, status: 500, messages: ["Server Error"] };
  }
}
