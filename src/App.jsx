import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import { useAuth } from './auth/AuthProvider'

function App() {
  const auth = useAuth()

  return (
    <Routes>
      <Route
        path="/"
        element={
          auth.isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route path="/login" element={<Login />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* catch-all to send users to a sensible place */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
