import { useMutation } from "@tanstack/react-query";
import { signIn } from "@/services/auth";
import { addToastError } from "@/lib/addToastError";
import { useSessionChange } from "./useSessionChange";

export function useSignIn() {
    const onSuccess = useSessionChange("/");

    return useMutation({
        mutationFn: signIn,
        onSuccess,
        onError: addToastError,
    });
}
