import { signUp } from "@/services/auth";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export function useSignUp() {
    const navigate = useNavigate()

    return useMutation({
        mutationFn: signUp,
        onSuccess: () => navigate("/", { replace: true })
    })
}