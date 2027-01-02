import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

// Os cookies são compartilhados entre abas, mas o cache do React Query não.
const sessions = typeof BroadcastChannel === "undefined"
    ? null
    : new BroadcastChannel("cascaio-session");

if (sessions) {
    sessions.onmessage = () => {
        if (window.location.pathname !== "/login") window.location.reload();
    };
}

export function useSessionChange(destination: "/" | "/login") {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return () => {
        queryClient.clear();
        sessions?.postMessage("changed");
        navigate(destination, { replace: true });
    };
}
