import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import ToastProvider from '@/components/ui/toast'
import { PWAInstallPrompt } from '@/components/PWAInstallPrompt'
import { Login, Register, AuthGuard } from './pages/auth'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/dashboard/Dashboard'
import MonsterTypePage from './pages/monster-type/MonsterType'
import CreateMonsterTypePage from './pages/monster-type/CreateMonsterType'
import MonsterTypeDetailPage from './pages/monster-type/MonsterTypeDetail'
import EditMonsterTypePage from './pages/monster-type/EditMonsterType'
import { BaseTypePage, BaseTypeDetail, CreateBaseType, EditBaseType } from './pages/base-type'
import { MonsterPage, MonsterDetailPage, CreateMonsterPage, EditMonsterPage } from './pages/monster'
import { MaintenancePage, CreateMaintenancePage, EditMaintenancePage, MaintenanceDetailPage } from './pages/maintenance'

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
          <Route path="base-type" element={<BaseTypePage />} />
          <Route path="base-type/create" element={<CreateBaseType />} />
          <Route path="base-type/:id" element={<BaseTypeDetail />} />
          <Route path="base-type/:id/edit" element={<EditBaseType />} />
          <Route path="monster" element={<MonsterPage />} />
          <Route path="monster/create" element={<CreateMonsterPage />} />
          <Route path="monster/:id" element={<MonsterDetailPage />} />
          <Route path="monster/:id/edit" element={<EditMonsterPage />} />
          <Route path="maintenance" element={<MaintenancePage />} />
          <Route path="maintenance/create" element={<CreateMaintenancePage />} />
          <Route path="maintenance/:id" element={<MaintenanceDetailPage />} />
          <Route path="maintenance/:id/edit" element={<EditMaintenancePage />} />
        </Route>
        
        {/* Default redirects */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
      <PWAInstallPrompt />
      </Router>
    </ToastProvider>
  )
}

export default App
