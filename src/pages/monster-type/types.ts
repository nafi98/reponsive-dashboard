export interface MonsterType {
  id: string
  name: string
}

export interface MonsterTypeResponse {
  data: MonsterType[]
  total_data: number
}

export interface MonsterTypeSearchParams {
  search?: string
  page?: number
  limit?: number
}

export interface MonsterTypeApiError {
  message: string
  status?: number
}

export interface CreateMonsterTypeDto {
  name: string
}
