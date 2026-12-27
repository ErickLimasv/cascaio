import { signIn } from "@/services/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { addAuthToastError } from "@/lib/addAuthToastError";

export function useSignIn() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: signIn,
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ["user"] })
            navigate("/", { replace: true })
        },
        onError: (error) => {
            addAuthToastError(error)
        },
    })
}