import { z } from 'zod'

// Core BaseType interface
export interface BaseType {
  id: string
  name: string
  monsters?: Monster[]
}

// Monster interface for nested data in list view
export interface Monster {
  id: string
  name: string
  description: string
  hp: number
  attack: number
  def: number
  speed: number
  baseType: {
    id: string
    name: string
  }
}

// API Request types
export interface CreateBaseTypeDto {
  name: string
}

export interface UpdateBaseTypeDto {
  name: string
}

export interface BaseTypeListParams {
  search?: string
  page: number
  limit: number
}

// API Response types
export interface BaseTypeListResponse {
  data: BaseType[]
  total_data: number
}

export interface BaseTypeCreateResponse {
  id: string
  name: string
}

export interface BaseTypeUpdateResponse {
  id: string
  name: string
}

export interface BaseTypeDetailResponse {
  id: string
  name: string
}

export interface BaseTypeDeleteResponse {
  name: string
}

// API Error type
export interface BaseTypeApiError {
  message: string
  status?: number
}

// Zod validation schemas
export const createBaseTypeSchema = z.object({
  name: z.string()
    .min(1, 'Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .trim()
})

export const updateBaseTypeSchema = z.object({
  name: z.string()
    .min(1, 'Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .trim()
})

// Form data types
export type CreateBaseTypeFormData = z.infer<typeof createBaseTypeSchema>
export type UpdateBaseTypeFormData = z.infer<typeof updateBaseTypeSchema>
