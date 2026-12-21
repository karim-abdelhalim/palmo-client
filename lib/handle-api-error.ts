import { ApiError } from "@/types/error-response";
import type { AxiosError } from "axios";
import { toast } from "sonner";

export default function handleApiError(
  error: unknown,
  fallbackMessage = "حدث خطأ أثناء تنفيذ العملية",
) {
  if (!error) return;
  const err = error as AxiosError<ApiError>;
  let message = fallbackMessage;

  if (err?.response) {
    switch (err.status) {
      case 401:
        return;
      default:
        message = err.response.data.message;
    }
  }

  toast.error(message);
}