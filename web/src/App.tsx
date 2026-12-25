import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Index from './pages/index'
import SignUp from './pages/signup/signup'
import SignIn from './pages/signin/signin'

function App() {

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Index/>} />

                <Route path="/signup" element={<SignUp/>} />

                <Route path="/signin" element={<SignIn/>} />

                <Route path="/*" element={<h1>404</h1>} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
