import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthState, User, LoginFormData, RegisterFormData, ApiError } from '../pages/auth/types'
import AuthService from '../pages/auth/services/authService'

interface AuthActions {
  login: (credentials: LoginFormData) => Promise<void>
  register: (userData: RegisterFormData) => Promise<void>
  logout: () => void
  clearError: () => void
  setLoading: (loading: boolean) => void
  initializeAuth: () => void
}

type AuthStore = AuthState & AuthActions

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Actions
      login: async (credentials: LoginFormData) => {
        set({ isLoading: true, error: null })
        
        try {
          const response = await AuthService.login(credentials)
          const token = response.access_token
          
          // Store token
          AuthService.storeToken(token)
          
          // For now, we'll extract user info from the token or use a placeholder
          // In a real app, you might need to fetch user details separately
          const user: User = {
            id: 'user-id', // Would come from token or separate API call
            email: credentials.email,
            role: 'USER'
          }
          
          AuthService.storeUser(user)
          
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          })
        } catch (error) {
          const apiError = error as ApiError
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            error: apiError.message || 'Login failed',
          })
          throw error
        }
      },

      register: async (userData: RegisterFormData) => {
        set({ isLoading: true, error: null })
        
        try {
          await AuthService.register(userData)
          
          // After successful registration, automatically log in
          await get().login({
            email: userData.email,
            password: userData.password,
          })
        } catch (error) {
          const apiError = error as ApiError
          set({
            isLoading: false,
            error: apiError.message || 'Registration failed',
          })
          throw error
        }
      },

      logout: () => {
        AuthService.logout()
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        })
      },

      clearError: () => {
        set({ error: null })
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },

      initializeAuth: () => {
        const token = AuthService.getStoredToken()
        const user = AuthService.getStoredUser()
        
        if (token && user) {
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          })
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)
