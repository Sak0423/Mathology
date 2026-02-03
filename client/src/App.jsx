import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import JEEProgress from './pages/JEEProgress'
import Topics from './pages/Topics'
import Tags from './pages/Tags'
import Notes from './pages/Notes'
import Login from './pages/Login'
import Register from './pages/Register'
import { useStore } from './store/store'

function App() {
    const { token } = useStore()

    return (
        <Routes>
            <Route path="/login" element={!token ? <Login /> : <Navigate to="/" />} />
            <Route path="/register" element={!token ? <Register /> : <Navigate to="/" />} />
            <Route path="/" element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route path="jee" element={<JEEProgress />} />
                <Route path="topics" element={<Topics />} />
                <Route path="tags" element={<Tags />} />
                <Route path="notes" element={<Notes />} />
            </Route>
        </Routes>
    )
}

export default App
