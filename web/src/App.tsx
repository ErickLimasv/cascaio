import { BrowserRouter, Routes, Route } from "react-router";
import Dashboard from "./pages/dashboard/Dashboard";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import Auth from "./pages/auth/Auth";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<Auth/>} />

        <Route element={<ProtectedRoute/>}>
          <Route path="/" element={<Dashboard/>} />
        </Route>

        <Route path="*" element={<h1>404</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
