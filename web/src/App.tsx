import { BrowserRouter, Routes, Route } from "react-router";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import Auth from "./pages/Auth";
import Overview from "./pages/Overview";
import DashboardLayout from "./layout/DashboardLayout";
import Charts from "./pages/Charts";
import Expenses from "./pages/Expenses";
import Incomes from "./pages/Incomes";
import Establishments from "./pages/Establishments";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Auth/>} />

        <Route element={<ProtectedRoute/>}>
          <Route element={<DashboardLayout/>}>
            <Route path="/" element={<Overview />} />
            <Route path="/graficos" element={<Charts />} />
            <Route path="/gastos" element={<Expenses />} />
            <Route path="/ganhos" element={<Incomes />} />
            <Route path="/estabelecimentos" element={<Establishments />} />
          </Route>
        </Route>

        <Route path="*" element={<h1>404</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
