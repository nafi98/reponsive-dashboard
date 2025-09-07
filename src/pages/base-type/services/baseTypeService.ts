import apiClient from '@/services/apiClient'
import type {
  BaseTypeListParams,
  BaseTypeListResponse,
  CreateBaseTypeDto,
  BaseTypeCreateResponse,
  UpdateBaseTypeDto,
  BaseTypeUpdateResponse,
  BaseTypeDetailResponse,
  BaseTypeDeleteResponse,
  BaseTypeApiError
} from '../types'

/**
 * Fetch all base types with optional search and pagination
 */
export const fetchBaseTypes = async (params: BaseTypeListParams): Promise<BaseTypeListResponse> => {
  try {
    const searchParams = new URLSearchParams({
      page: params.page.toString(),
      limit: params.limit.toString(),
    })
    
    if (params.search && params.search.trim()) {
      searchParams.append('search', params.search.trim())
    }

    const response = await apiClient.get<BaseTypeListResponse>(`/base-types?${searchParams.toString()}`)
    return response.data
  } catch (error) {
    throw error as BaseTypeApiError
  }
}

/**
 * Create a new base type
 */
export const createBaseType = async (data: CreateBaseTypeDto): Promise<BaseTypeCreateResponse> => {
  try {
    const response = await apiClient.post<BaseTypeCreateResponse>('/base-types', data)
    return response.data
  } catch (error) {
    throw error as BaseTypeApiError
  }
}

/**
 * Fetch a single base type by ID
 */
export const fetchBaseTypeById = async (id: string): Promise<BaseTypeDetailResponse> => {
  try {
    const response = await apiClient.get<BaseTypeDetailResponse>(`/base-types/${id}`)
    return response.data
  } catch (error) {
    throw error as BaseTypeApiError
  }
}

/**
 * Update a base type by ID using PATCH
 */
export const updateBaseType = async (id: string, data: UpdateBaseTypeDto): Promise<BaseTypeUpdateResponse> => {
  try {
    const response = await apiClient.patch<BaseTypeUpdateResponse>(`/base-types/${id}`, data)
    return response.data
  } catch (error) {
    throw error as BaseTypeApiError
  }
}

/**
 * Delete a base type by ID
 */
export const deleteBaseType = async (id: string): Promise<BaseTypeDeleteResponse> => {
  try {
    const response = await apiClient.delete<BaseTypeDeleteResponse>(`/base-types/${id}`)
    return response.data
  } catch (error) {
    throw error as BaseTypeApiError
  }
}
