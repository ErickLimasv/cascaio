import { isAxiosError } from "axios";
import { Navigate, Outlet } from "react-router";
import { useUser } from "@/hooks/useUser";
import LoadingScreen from "@/components/loading/LoadingScreen";

export function ProtectedRoute() {
  const { data, isPending, error, refetch } = useUser();

  if (isPending) return <LoadingScreen />;

  if (isAxiosError(error) && error.response?.status === 401) {
    return <Navigate to="/login" replace />;
  }

  if (!data && error) {
    return (
      <main className="grid min-h-svh place-content-center gap-4 text-center">
        <p role="alert">Não foi possível verificar sua sessão.</p>
        <button className="underline" onClick={() => refetch()}>Tentar novamente</button>
      </main>
    );
  }

  if (!data) return <Navigate to="/login" replace />;

  return <Outlet context={data} />;
}
