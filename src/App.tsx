import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import ToastProvider from '@/components/ui/toast'
import { Login, Register, AuthGuard } from './pages/auth'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/dashboard/Dashboard'
import MonsterTypePage from './pages/monster-type/MonsterType'
import CreateMonsterTypePage from './pages/monster-type/CreateMonsterType'
import MonsterTypeDetailPage from './pages/monster-type/MonsterTypeDetail'
import EditMonsterTypePage from './pages/monster-type/EditMonsterType'
import BaseType from './pages/base-type/BaseType'
import Monster from './pages/monster/Monster'

function App() {
  return (
    <ToastProvider>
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
          <Route path="monster-type/create" element={<CreateMonsterTypePage />} />
          <Route path="monster-type/:id" element={<MonsterTypeDetailPage />} />
          <Route path="monster-type/:id/edit" element={<EditMonsterTypePage />} />
          <Route path="base-type" element={<BaseType />} />
          <Route path="monster" element={<Monster />} />
        </Route>
        
        {/* Default redirects */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
      </Router>
    </ToastProvider>
  )
}

export default App
