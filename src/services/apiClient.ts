import axios from 'axios'

// Shared API client used across services
const BASE_URL = import.meta.env.DEV ? '/api' : 'https://pokedex.nafifurqon.com'

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'accept': 'application/json',
  },
})
// Attach token if present
apiClient.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem('auth_token')
    if (token && config.headers) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
  } catch (e) {
    // ignore errors reading localStorage in non-browser envs
    void e
  }
  return config
})

// Optional: handle 401 globally (could redirect to login)
apiClient.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      try {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('auth_user')
        // In-browser navigation handled by app; we avoid direct window.location here
      } catch (e) {
        void e
      }
    }
    return Promise.reject(err)
  }
)
export default apiClient
