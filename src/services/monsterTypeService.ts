import axios from 'axios'
import type { MonsterTypeResponse, MonsterTypeSearchParams, MonsterTypeApiError } from '@/types/monsterType'

const BASE_URL = 'https://pokedex.nafifurqon.com'

// Create axios instance for monster type API
const monsterTypeApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'accept': 'application/json',
  },
})

// Response interceptor for error handling
monsterTypeApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError: MonsterTypeApiError = {
      message: error.response?.data?.message || error.message || 'An unexpected error occurred',
      status: error.response?.status,
    }
    return Promise.reject(apiError)
  }
)

/**
 * Fetch monster types with optional search and pagination
 */
export const fetchMonsterTypes = async (params: MonsterTypeSearchParams): Promise<MonsterTypeResponse> => {
  try {
    const queryParams = new URLSearchParams({
      page: params.page.toString(),
      limit: params.limit.toString(),
    })

    // Add search parameter if provided
    if (params.search && params.search.trim()) {
      queryParams.append('search', params.search.trim())
    }

    const response = await monsterTypeApi.get<MonsterTypeResponse>(`/monster-types?${queryParams}`)
    return response.data
  } catch (error) {
    // Re-throw the processed error from interceptor
    throw error as MonsterTypeApiError
  }
}

export default monsterTypeApi
