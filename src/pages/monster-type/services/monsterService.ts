import type { MonsterTypeResponse, MonsterTypeSearchParams, MonsterTypeApiError } from '../types'
import { apiClient } from '@/services/apiClient'

// Response interceptor is handled globally if needed; keep module simple

export const fetchMonsterTypes = async (params: MonsterTypeSearchParams): Promise<MonsterTypeResponse> => {
  try {
    const queryParams = new URLSearchParams({
      page: params.page?.toString() ?? '1',
      limit: params.limit?.toString() ?? '10',
    })

    if (params.search && params.search.trim()) {
      queryParams.append('search', params.search.trim())
    }

    const response = await apiClient.get<MonsterTypeResponse>(`/monster-types?${queryParams}`)
    return response.data
  } catch (error) {
    throw error as MonsterTypeApiError
  }
}

export const createMonsterType = async (payload: { name: string }) => {
  try {
    const response = await apiClient.post('/monster-types', payload)
    return response.data
  } catch (error) {
    throw error as MonsterTypeApiError
  }
}

export const fetchMonsterTypeById = async (id: string) => {
  try {
    const response = await apiClient.get(`/monster-types/${id}`)
    return response.data
  } catch (error) {
    throw error as MonsterTypeApiError
  }
}

export const updateMonsterType = async (id: string, payload: { name: string }) => {
  try {
    // Use PATCH for partial updates (matches API contract)
    const response = await apiClient.patch(`/monster-types/${id}`, payload)
    return response.data
  } catch (error) {
    throw error as MonsterTypeApiError
  }
}

export const deleteMonsterType = async (id: string) => {
  try {
    const response = await apiClient.delete(`/monster-types/${id}`)
    return response.data
  } catch (error) {
    throw error as MonsterTypeApiError
  }
}

export default {
  fetchMonsterTypes,
  createMonsterType,
  fetchMonsterTypeById,
  updateMonsterType,
}
