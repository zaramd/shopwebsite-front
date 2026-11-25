import { toast } from "sonner";
import type { ActionResult } from "./safeAction";

export function showApiErrors(result: ActionResult<unknown>) {
  if (result.success) return;
  result.messages.forEach((message) => toast.error(message, { id: message }));
}
