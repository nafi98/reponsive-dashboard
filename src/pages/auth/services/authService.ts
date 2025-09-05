import axios from 'axios'
import type { AxiosResponse } from 'axios'
import type {
  RegisterRequest,
  RegisterResponse,
  LoginRequest,
  LoginResponse,
  ApiError,
  User,
} from '../types'

// Base API configuration
const API_BASE_URL = import.meta.env.DEV ? '/api' : 'https://pokedex.nafifurqon.com'

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'accept': 'application/json',
  },
})

// Auth API Service
export class AuthService {
  /**
   * Register a new user
   */
  static async register(data: RegisterRequest): Promise<RegisterResponse> {
    try {
      const response: AxiosResponse<RegisterResponse> = await apiClient.post(
        '/users/register',
        data
      )
      
      if (response.status === 201) {
        return response.data
      }
      
      throw new Error('Registration failed')
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data?.message || 'Registration failed'
        const errorStatus = error.response?.status
        
        const apiError: ApiError = {
          message: errorMessage,
          status: errorStatus,
        }
        
        throw apiError
      }
      
      throw new Error('Network error occurred during registration')
    }
  }

  /**
   * Login user
   */
  static async login(data: LoginRequest): Promise<LoginResponse> {
    try {
      const response: AxiosResponse<LoginResponse> = await apiClient.post(
        '/auth/login',
        data
      )
      
      if (response.status === 201) {
        return response.data
      }
      
      throw new Error('Login failed')
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data?.message || 'Invalid email or password'
        const errorStatus = error.response?.status
        
        const apiError: ApiError = {
          message: errorMessage,
          status: errorStatus,
        }
        
        throw apiError
      }
      
      throw new Error('Network error occurred during login')
    }
  }

  /**
   * Logout user (clear local storage)
   */
  static logout(): void {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
  }

  /**
   * Get stored token from localStorage
   */
  static getStoredToken(): string | null {
    return localStorage.getItem('auth_token')
  }

  /**
   * Store token in localStorage
   */
  static storeToken(token: string): void {
    localStorage.setItem('auth_token', token)
  }

  /**
   * Get stored user from localStorage
   */
  static getStoredUser(): User | null {
    const userStr = localStorage.getItem('auth_user')
    return userStr ? JSON.parse(userStr) : null
  }

  /**
   * Store user in localStorage
   */
  static storeUser(user: User): void {
    localStorage.setItem('auth_user', JSON.stringify(user))
  }
}

// Export default instance
export default AuthService
