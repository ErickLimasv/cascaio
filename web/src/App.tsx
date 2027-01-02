import { lazy, Suspense } from "react";
import NotFoundSkeleton from "./components/loading/NotFoundSkeleton";
import { BrowserRouter, Navigate, Routes, Route } from "react-router";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import DashboardLayout from "./layout/DashboardLayout";
import LoadingScreen from "./components/loading/LoadingScreen";

const Auth = lazy(() => import("./pages/Auth"));

const Charts = lazy(() => import("./pages/Charts"));
const Expenses = lazy(() => import("./pages/expense/Expenses"));
const Incomes = lazy(() => import("./pages/income/Incomes"));
const Establishments = lazy(() => import("./pages/establishment/Establishments"));

const NotFound = lazy(() => import("./pages/NotFound"));

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Suspense fallback={<LoadingScreen />}><Auth /></Suspense>} />

        <Route element={<ProtectedRoute/>}>
          <Route element={<DashboardLayout/>}>
            <Route path="/" element={<Navigate to="/graficos" replace />} />
            <Route path="/graficos" element={<Charts />} />
            <Route path="/gastos" element={<Expenses />} />
            <Route path="/ganhos" element={<Incomes />} />
            <Route path="/estabelecimentos" element={<Establishments />} />
            <Route path="/estabelecimentos/adicionar" element={<Establishments />} />
            <Route path="/estabelecimentos/editar/:id" element={<Establishments />} />
            <Route path="/gastos/adicionar" element={<Expenses />} />
            <Route path="/ganhos/adicionar" element={<Incomes />} />
          </Route>
        </Route>

        <Route path="*" element={
          <Suspense fallback={<NotFoundSkeleton />}>
            <NotFound />
          </Suspense>
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
