import { useMutation } from "@tanstack/react-query";
import { signUp } from "@/services/auth";
import { addToastError } from "@/lib/addToastError";
import { useSessionChange } from "./useSessionChange";

export function useSignUp() {
    const onSuccess = useSessionChange("/");

    return useMutation({
        mutationFn: signUp,
        onSuccess,
        onError: addToastError,
    });
}
