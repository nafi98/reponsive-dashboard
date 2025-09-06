import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Login, Register, AuthGuard } from './pages/auth'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/dashboard/Dashboard'
import MonsterTypePage from './pages/monster-type/MonsterType'
import BaseType from './pages/base-type/BaseType'
import Monster from './pages/monster/Monster'

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        
        {/* Protected dashboard routes */}
        <Route 
          path="/dashboard" 
          element={
            <AuthGuard requireAuth={true}>
              <DashboardLayout />
            </AuthGuard>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="monster-type" element={<MonsterTypePage />} />
          <Route path="base-type" element={<BaseType />} />
          <Route path="monster" element={<Monster />} />
        </Route>
        
        {/* Default redirects */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  )
}

export default App
