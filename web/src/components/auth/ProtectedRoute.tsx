import { Navigate, Outlet } from "react-router";
import { useUser } from "@/hooks/useUser";
import LoadingScreen from "@/components/loading/LoadingScreen";

export function ProtectedRoute() {
  const { data, isPending } = useUser();

  if (isPending) return <LoadingScreen />;

  if (!data) return <Navigate to="/login" replace />;

  return <Outlet />;
}
