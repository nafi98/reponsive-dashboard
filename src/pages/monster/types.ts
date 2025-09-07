import { z } from 'zod'

// Core Monster interface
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
  monsterTypes: Array<{
    id: string
    name: string
  }>
  catched: boolean
}

// Base Type interface for dropdowns
export interface BaseType {
  id: string
  name: string
}

// Monster Type interface for dropdowns
export interface MonsterType {
  id: string
  name: string
}

// API Request types
export interface CreateMonsterDto {
  name: string
  description: string
  baseType: string // UUID
  monsterTypes: string[] // Array of UUIDs
  hp: number
  attack: number
  def: number
  speed: number
}

export interface UpdateMonsterDto {
  name: string
  description: string
  baseType: string // UUID
  monsterTypes: string[] // Array of UUIDs
  hp: number
  attack: number
  def: number
  speed: number
}

// API Response types
export interface MonsterListResponse {
  data: Monster[]
  total_data: number
}

export interface MonsterDeleteResponse {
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
  monsterTypes: Array<{
    id: string
    name: string
  }>
  catched: boolean
}

// Query parameters for list API
export interface MonsterListParams {
  search?: string
  types?: string[] // Array of monster type IDs
  sort?: 'id' | 'name'
  order?: 'ASC' | 'DESC'
  page: number
  limit: number
}

// Zod validation schemas
export const createMonsterSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  baseType: z.string().min(1, 'Base type is required'),
  monsterTypes: z.array(z.string()).min(1, 'At least one monster type is required'),
  hp: z.number().min(1, 'HP must be at least 1'),
  attack: z.number().min(1, 'Attack must be at least 1'),
  def: z.number().min(1, 'Defense must be at least 1'),
  speed: z.number().min(1, 'Speed must be at least 1'),
})

export const updateMonsterSchema = createMonsterSchema

export type CreateMonsterFormData = z.infer<typeof createMonsterSchema>
export type UpdateMonsterFormData = z.infer<typeof updateMonsterSchema>

// Component prop interfaces
export interface MonsterListProps {
  className?: string
}

export interface MonsterDetailProps {
  monsterId: string
  className?: string
}

export interface CreateMonsterProps {
  className?: string
}

export interface EditMonsterProps {
  monsterId: string
  className?: string
}

export interface MonsterCardProps {
  monster: Monster
  onDelete?: (monster: Monster) => void
  className?: string
}

export interface MonsterTableRowProps {
  monster: Monster
  onDelete?: (monster: Monster) => void
}
