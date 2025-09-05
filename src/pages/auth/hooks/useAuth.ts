import { useAuthStore } from '../../../stores/authStore'

/**
 * Custom hook for authentication state and actions
 * Provides easy access to auth store without exposing internal implementation
 */
export const useAuth = () => {
  const store = useAuthStore()
  
  return {
    // State
    user: store.user,
    token: store.token,
    isAuthenticated: store.isAuthenticated,
    isLoading: store.isLoading,
    error: store.error,
    
    // Actions
    login: store.login,
    register: store.register,
    logout: store.logout,
    clearError: store.clearError,
    setLoading: store.setLoading,
    initializeAuth: store.initializeAuth,
  }
}

/**
 * Hook to check if user is authenticated
 */
export const useIsAuthenticated = () => {
  return useAuthStore((state) => state.isAuthenticated)
}

/**
 * Hook to get current user
 */
export const useCurrentUser = () => {
  return useAuthStore((state) => state.user)
}

/**
 * Hook to get auth loading state
 */
export const useAuthLoading = () => {
  return useAuthStore((state) => state.isLoading)
}

/**
 * Hook to get auth error
 */
export const useAuthError = () => {
  return useAuthStore((state) => state.error)
}
