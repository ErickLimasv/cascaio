import { useMutation } from "@tanstack/react-query";
import { logout } from "@/services/auth";
import { addToastError } from "@/lib/addToastError";
import { useSessionChange } from "./useSessionChange";

export function useLogout() {
    const onSuccess = useSessionChange("/login");

    return useMutation({
        mutationFn: logout,
        onSuccess,
        onError: addToastError,
    });
}
