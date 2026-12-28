import { signIn } from "@/services/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { addToastError } from "@/lib/addToastError";

export function useSignIn() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: signIn,
        onSuccess: () => {
            queryClient.clear();
            navigate("/", { replace: true })
        },
        onError: (error) => {
            addToastError(error)
        },
    })
}