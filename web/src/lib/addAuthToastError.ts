import { toast } from "@/components/ui/toast";
import getErrorMessage from "./getErrorMessage";

export function addAuthToastError(error: Error) {
    const messages = getErrorMessage(error);

    toast.add({
        type: "error",
        description: messages.join("\n"),
        priority: "high",
        timeout: 4000 * messages.length,
    });
}