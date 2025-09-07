import { apiClient } from '@/services/apiClient'
import type {
  Monster,
  MonsterListResponse,
  MonsterDeleteResponse,
  CreateMonsterDto,
  UpdateMonsterDto,
  MonsterListParams,
} from '../types'

// Fetch all monsters with search, filtering, sorting, and pagination
export const fetchMonsters = async (params: MonsterListParams): Promise<MonsterListResponse> => {
  const searchParams = new URLSearchParams()
  
  if (params.search) {
    searchParams.append('search', params.search)
  }
  
  if (params.types && params.types.length > 0) {
    // API expects types as comma-separated string or multiple type params
    params.types.forEach(typeId => {
      searchParams.append('types', typeId)
    })
  }
  
  if (params.sort) {
    searchParams.append('sort', params.sort)
  }
  
  if (params.order) {
    searchParams.append('order', params.order)
  }
  
  searchParams.append('page', params.page.toString())
  searchParams.append('limit', params.limit.toString())

  const response = await apiClient.get<MonsterListResponse>(`/monsters?${searchParams.toString()}`)
  return response.data
}

// Create a new monster
export const createMonster = async (data: CreateMonsterDto): Promise<Monster> => {
  const response = await apiClient.post<Monster>('/monsters', data)
  return response.data
}

// Fetch a single monster by ID
export const fetchMonsterById = async (id: string): Promise<Monster> => {
  const response = await apiClient.get<Monster>(`/monsters/${id}`)
  return response.data
}

// Update a monster
export const updateMonster = async (id: string, data: UpdateMonsterDto): Promise<Monster> => {
  const response = await apiClient.patch<Monster>(`/monsters/${id}`, data)
  return response.data
}

// Delete a monster
export const deleteMonster = async (id: string): Promise<MonsterDeleteResponse> => {
  const response = await apiClient.delete<MonsterDeleteResponse>(`/monsters/${id}`)
  return response.data
}
