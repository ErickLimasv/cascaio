import { Navigate, Outlet } from "react-router";
import { useUser } from "@/hooks/UseUser";

export function ProtectedRoute() {
  const { data, isPending } = useUser();

  if (isPending) return <h1>Carregando...</h1>

  if (!data) return <Navigate to="/login" replace />;

  return <Outlet />;
}