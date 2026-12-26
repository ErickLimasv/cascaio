import { logout } from "@/services/auth";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export function useLogout() {
    const navigate = useNavigate()

    return useMutation({
        mutationFn: logout,
        onSuccess: () => navigate("/login", { replace: true })
    })
}