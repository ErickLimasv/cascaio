import { BrowserRouter, Routes, Route } from "react-router";
import SignIn from "./pages/signin/SignIn";
import AuthLayout from "./layout/AuthLayout";
import SignUp from "./pages/signup/SignUp";
import Dashboard from "./pages/dashboard/Dashboard";
import { ProtectedRoute } from "./components/ProtectedRoute";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout/>} >
          <Route path="/login" element={<SignIn/>} />
          <Route path="/cadastro" element={<SignUp/>} />
        </Route>

        <Route element={<ProtectedRoute/>}>
          <Route path="/" element={<Dashboard/>} />
        </Route>

        <Route path="*" element={<h1>404</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
