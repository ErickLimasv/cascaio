import { addAuthToastError } from "@/lib/addAuthToastError";
import { signUp } from "@/services/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export function useSignUp() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: signUp,
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ["user"] })
            navigate("/", { replace: true })
        },
        onError: (error) => {
            addAuthToastError(error)
        },
    })
}