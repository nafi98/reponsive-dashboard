import { apiClient } from '@/services/apiClient'
import type {
  MaintenanceListResponse,
  MaintenanceResponse,
  MaintenanceListParams,
  CreateMaintenanceFormData,
  UpdateMaintenanceFormData,
  StatusUpdateFormData,
  StaffAssignment
} from '../types'

// Import mock services for development
import {
  mockFetchMaintenances,
  mockFetchMaintenanceById,
  mockCreateMaintenance,
  mockUpdateMaintenance,
  mockUpdateMaintenanceStatus,
  mockDeleteMaintenance,
  mockExportMaintenances,
  mockSearchCustomers
} from './mockMaintenanceService'

// Flag to switch between mock and real API
const USE_MOCK_DATA = true

// Get list of maintenances with filtering and pagination
export const fetchMaintenances = async (params: MaintenanceListParams = {}): Promise<MaintenanceListResponse> => {
  if (USE_MOCK_DATA) {
    return mockFetchMaintenances(params)
  }

  const searchParams = new URLSearchParams()
  
  // Add search parameters
  if (params.search) searchParams.append('search', params.search)
  if (params.customerName) searchParams.append('customer_name', params.customerName)
  if (params.plateNumber) searchParams.append('plate_number', params.plateNumber)
  if (params.status && params.status.length > 0) {
    params.status.forEach(status => searchParams.append('status[]', status))
  }
  if (params.page) searchParams.append('page', params.page.toString())
  if (params.limit) searchParams.append('per_page', params.limit.toString())
  if (params.sort) searchParams.append('sort_by', params.sort)
  if (params.order) searchParams.append('sort_order', params.order.toLowerCase())
  
  const queryString = searchParams.toString()
  const url = queryString ? `/maintenances?${queryString}` : '/maintenances'
  
  const response = await apiClient.get(url)
  return response.data
}

// Get single maintenance by ID
export const fetchMaintenanceById = async (id: string): Promise<MaintenanceResponse> => {
  if (USE_MOCK_DATA) {
    return mockFetchMaintenanceById(id)
  }

  const response = await apiClient.get(`/maintenances/${id}`)
  return response.data
}

// Create new maintenance
export const createMaintenance = async (data: CreateMaintenanceFormData): Promise<MaintenanceResponse> => {
  if (USE_MOCK_DATA) {
    return mockCreateMaintenance(data)
  }

  // Transform form data to API format
  const apiData = {
    plate_number: data.plateNumber,
    customer_name: data.customerName,
    description: data.description,
    vehicle_type: data.vehicleType,
    vehicle_year: data.vehicleYear,
    vehicle_brand: data.vehicleBrand,
    estimated_cost: data.estimatedCost,
    estimated_duration: data.estimatedDuration,
    initial_staff_name: data.initialStaffName
  }
  
  const response = await apiClient.post('/maintenances', apiData)
  return response.data
}

// Update maintenance
export const updateMaintenance = async (id: string, data: UpdateMaintenanceFormData): Promise<MaintenanceResponse> => {
  if (USE_MOCK_DATA) {
    return mockUpdateMaintenance(id, data)
  }

  // Transform form data to API format
  const apiData = {
    plate_number: data.plateNumber,
    customer_name: data.customerName,
    description: data.description,
    vehicle_type: data.vehicleType,
    vehicle_year: data.vehicleYear,
    vehicle_brand: data.vehicleBrand,
    estimated_cost: data.estimatedCost,
    actual_cost: data.actualCost,
    estimated_duration: data.estimatedDuration,
    status: data.status
  }
  
  const response = await apiClient.put(`/maintenances/${id}`, apiData)
  return response.data
}

// Update maintenance status and assign staff
export const updateMaintenanceStatus = async (id: string, data: StatusUpdateFormData): Promise<MaintenanceResponse> => {
  if (USE_MOCK_DATA) {
    return mockUpdateMaintenanceStatus(id, data)
  }

  const apiData = {
    status: data.status,
    staff_name: data.staffName,
    notes: data.notes
  }
  
  const response = await apiClient.patch(`/maintenances/${id}/status`, apiData)
  return response.data
}

// Delete maintenance
export const deleteMaintenance = async (id: string): Promise<void> => {
  if (USE_MOCK_DATA) {
    return mockDeleteMaintenance(id)
  }

  await apiClient.delete(`/maintenances/${id}`)
}

// Get staff assignments for a maintenance
export const fetchMaintenanceStaff = async (id: string): Promise<{ data: StaffAssignment[] }> => {
  const response = await apiClient.get(`/maintenances/${id}/staff`)
  return response.data
}

// Add staff assignment to specific status
export const addStaffAssignment = async (id: string, data: { status: string, staffName: string, notes?: string }): Promise<{ data: StaffAssignment }> => {
  const apiData = {
    status: data.status,
    staff_name: data.staffName,
    notes: data.notes
  }
  
  const response = await apiClient.post(`/maintenances/${id}/staff`, apiData)
  return response.data
}

// Remove staff assignment
export const removeStaffAssignment = async (maintenanceId: string, assignmentId: string): Promise<void> => {
  await apiClient.delete(`/maintenances/${maintenanceId}/staff/${assignmentId}`)
}

// Get maintenance statistics
export const fetchMaintenanceStats = async (): Promise<{
  total: number
  byStatus: Record<string, number>
  avgDuration: number
  avgCost: number
}> => {
  const response = await apiClient.get('/maintenances/stats')
  return response.data
}

// Export maintenance data to CSV
export const exportMaintenances = async (params: MaintenanceListParams = {}): Promise<Blob> => {
  if (USE_MOCK_DATA) {
    return mockExportMaintenances(params)
  }

  const searchParams = new URLSearchParams()
  
  if (params.search) searchParams.append('search', params.search)
  if (params.customerName) searchParams.append('customer_name', params.customerName)
  if (params.plateNumber) searchParams.append('plate_number', params.plateNumber)
  if (params.status && params.status.length > 0) {
    params.status.forEach(status => searchParams.append('status[]', status))
  }
  
  const queryString = searchParams.toString()
  const url = queryString ? `/maintenances/export?${queryString}` : '/maintenances/export'
  
  const response = await apiClient.get(url, {
    responseType: 'blob'
  })
  
  return response.data
}

// Bulk update maintenance status
export const bulkUpdateMaintenanceStatus = async (ids: string[], status: string, staffName: string): Promise<{ success: number, failed: number }> => {
  const response = await apiClient.patch('/maintenances/bulk-status', {
    ids,
    status,
    staff_name: staffName
  })
  
  return response.data
}

// Search customers (for autocomplete)
export const searchCustomers = async (query: string): Promise<string[]> => {
  if (USE_MOCK_DATA) {
    return mockSearchCustomers(query)
  }

  const response = await apiClient.get(`/customers/search?q=${encodeURIComponent(query)}`)
  return response.data.data
}

// Search plate numbers (for autocomplete)
export const searchPlateNumbers = async (query: string): Promise<{ data: string[] }> => {
  const response = await apiClient.get(`/vehicles/search?q=${encodeURIComponent(query)}`)
  return response.data
}