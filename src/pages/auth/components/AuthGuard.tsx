import { useEffect, type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

interface AuthGuardProps {
  children: ReactNode
  requireAuth?: boolean
  redirectTo?: string
}

/**
 * AuthGuard component for protecting routes
 * - If requireAuth is true, redirects to login if not authenticated
 * - If requireAuth is false, redirects authenticated users away (for login/register pages)
 */
export const AuthGuard = ({ 
  children, 
  requireAuth = true, 
  redirectTo 
}: AuthGuardProps) => {
  const { isAuthenticated, initializeAuth } = useAuth()
  const location = useLocation()

  // Initialize auth on mount
  useEffect(() => {
    initializeAuth()
  }, [initializeAuth])

  // For protected routes - redirect to login if not authenticated
  if (requireAuth && !isAuthenticated) {
    const defaultRedirect = `/auth/login?redirect=${encodeURIComponent(location.pathname)}`
    return <Navigate to={redirectTo || defaultRedirect} replace />
  }

  // For auth pages - redirect authenticated users away
  if (!requireAuth && isAuthenticated) {
    const defaultRedirect = '/dashboard'
    return <Navigate to={redirectTo || defaultRedirect} replace />
  }

  return <>{children}</>
}

export default AuthGuard
