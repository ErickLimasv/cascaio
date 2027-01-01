import { BrowserRouter, Navigate, Routes, Route } from "react-router";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import Auth from "./pages/Auth";
import DashboardLayout from "./layout/DashboardLayout";
import Charts from "./pages/Charts";
import Expenses from "./pages/expense/Expenses";
import Incomes from "./pages/income/Incomes";
import Establishments from "./pages/establishment/Establishments";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Auth/>} />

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

        <Route path="*" element={<h1>404</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
