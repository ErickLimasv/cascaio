import { signIn } from "@/services/auth";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export function useSignIn() {
    const navigate = useNavigate()

    return useMutation({
        mutationFn: signIn,
        onSuccess: async () => {
            navigate("/", { replace: true })
        }
    })
}