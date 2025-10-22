import { z } from 'zod'

// Maintenance status enum
export const MaintenanceStatus = {
  CREATED: 'dibuat',
  INSPECTED: 'diinspeksi', 
  REPAIRED: 'diperbaiki',
  QC: 'di QC',
  PAYMENT: 'pembayaran',
  COMPLETED: 'selesai'
} as const

export type MaintenanceStatus = typeof MaintenanceStatus[keyof typeof MaintenanceStatus]

// Staff assignment for specific status
export interface StaffAssignment {
  id: string
  maintenanceId: string
  status: MaintenanceStatus
  staffName: string
  assignedAt: string
  notes?: string
}

// Maintenance record
export interface Maintenance {
  id: string
  plateNumber: string
  customerName: string
  status: MaintenanceStatus
  description: string
  vehicleType: string
  vehicleYear?: number
  vehicleBrand?: string
  createdAt: string
  updatedAt: string
  estimatedCost?: number
  actualCost?: number
  estimatedDuration?: number // in hours
  actualDuration?: number // in hours
  completedAt?: string
  notes?: string
  staffAssignments: StaffAssignment[]
}

// API response types
export interface MaintenanceListResponse {
  data: Maintenance[]
  total_data: number
  current_page: number
  per_page: number
  last_page: number
}

export interface MaintenanceResponse {
  data: Maintenance
}

// Form data types
export interface CreateMaintenanceFormData {
  plateNumber: string
  customerName: string
  description: string
  vehicleType: string
  vehicleYear?: number
  vehicleBrand?: string
  estimatedCost?: number
  estimatedDuration?: number
  initialStaffName: string
}

export interface MaintenanceFormData {
  plateNumber: string
  customerName: string
  status: MaintenanceStatus
  description: string
  vehicleType: string
  vehicleBrand: string
  estimatedCost?: number
  actualCost?: number
  estimatedDuration?: number
  actualDuration?: number
  notes?: string
}

export interface UpdateMaintenanceFormData {
  plateNumber: string
  customerName: string
  description: string
  vehicleType: string
  vehicleYear?: number
  vehicleBrand?: string
  estimatedCost?: number
  actualCost?: number
  estimatedDuration?: number
  status: MaintenanceStatus
}

export interface StatusUpdateFormData {
  status: MaintenanceStatus
  staffName: string
  notes?: string
}

// Query parameters
export interface MaintenanceListParams {
  search?: string
  status?: MaintenanceStatus[]
  customerName?: string
  plateNumber?: string
  page?: number
  limit?: number
  sort?: 'id' | 'plateNumber' | 'customerName' | 'createdAt' | 'status'
  order?: 'ASC' | 'DESC'
}

// Validation schemas
export const createMaintenanceSchema = z.object({
  plateNumber: z.string()
    .min(1, 'Plate number is required')
    .max(15, 'Plate number must be less than 15 characters')
    .regex(/^[A-Z0-9\s]+$/, 'Plate number must contain only letters, numbers, and spaces'),
  
  customerName: z.string()
    .min(1, 'Customer name is required')
    .max(100, 'Customer name must be less than 100 characters'),
  
  description: z.string()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must be less than 500 characters'),
  
  vehicleType: z.string()
    .min(1, 'Vehicle type is required')
    .max(50, 'Vehicle type must be less than 50 characters'),
  
  vehicleYear: z.number()
    .int('Vehicle year must be a whole number')
    .min(1990, 'Vehicle year must be 1990 or later')
    .max(new Date().getFullYear() + 1, 'Vehicle year cannot be in the future')
    .optional(),
  
  vehicleBrand: z.string()
    .max(50, 'Vehicle brand must be less than 50 characters')
    .optional(),
  
  estimatedCost: z.number()
    .min(0, 'Estimated cost cannot be negative')
    .max(100000000, 'Estimated cost is too high')
    .optional(),
  
  estimatedDuration: z.number()
    .min(0.5, 'Estimated duration must be at least 0.5 hours')
    .max(720, 'Estimated duration cannot exceed 720 hours (30 days)')
    .optional(),
  
  initialStaffName: z.string()
    .min(1, 'Initial staff name is required')
    .max(100, 'Staff name must be less than 100 characters')
})

export const updateMaintenanceSchema = z.object({
  plateNumber: z.string()
    .min(1, 'Plate number is required')
    .max(15, 'Plate number must be less than 15 characters')
    .regex(/^[A-Z0-9\s]+$/, 'Plate number must contain only letters, numbers, and spaces'),
  
  customerName: z.string()
    .min(1, 'Customer name is required')
    .max(100, 'Customer name must be less than 100 characters'),
  
  description: z.string()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must be less than 500 characters'),
  
  vehicleType: z.string()
    .min(1, 'Vehicle type is required')
    .max(50, 'Vehicle type must be less than 50 characters'),
  
  vehicleYear: z.number()
    .int('Vehicle year must be a whole number')
    .min(1990, 'Vehicle year must be 1990 or later')
    .max(new Date().getFullYear() + 1, 'Vehicle year cannot be in the future')
    .optional(),
  
  vehicleBrand: z.string()
    .max(50, 'Vehicle brand must be less than 50 characters')
    .optional(),
  
  estimatedCost: z.number()
    .min(0, 'Estimated cost cannot be negative')
    .max(100000000, 'Estimated cost is too high')
    .optional(),
  
  actualCost: z.number()
    .min(0, 'Actual cost cannot be negative')
    .max(100000000, 'Actual cost is too high')
    .optional(),
  
  estimatedDuration: z.number()
    .min(0.5, 'Estimated duration must be at least 0.5 hours')
    .max(720, 'Estimated duration cannot exceed 720 hours (30 days)')
    .optional(),
  
  status: z.enum([
    MaintenanceStatus.CREATED,
    MaintenanceStatus.INSPECTED,
    MaintenanceStatus.REPAIRED,
    MaintenanceStatus.QC,
    MaintenanceStatus.PAYMENT,
    MaintenanceStatus.COMPLETED
  ], {
    message: 'Please select a valid maintenance status'
  })
})

export const maintenanceFormSchema = z.object({
  plateNumber: z.string()
    .min(1, 'Plate number is required')
    .max(15, 'Plate number must be less than 15 characters')
    .regex(/^[A-Z0-9\s]+$/, 'Plate number must contain only letters, numbers, and spaces'),
  
  customerName: z.string()
    .min(1, 'Customer name is required')
    .max(100, 'Customer name must be less than 100 characters'),
  
  status: z.enum([
    MaintenanceStatus.CREATED,
    MaintenanceStatus.INSPECTED,
    MaintenanceStatus.REPAIRED,
    MaintenanceStatus.QC,
    MaintenanceStatus.PAYMENT,
    MaintenanceStatus.COMPLETED
  ], {
    message: 'Please select a valid maintenance status'
  }),
  
  description: z.string()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must be less than 500 characters'),
  
  vehicleType: z.string()
    .min(1, 'Vehicle type is required')
    .max(50, 'Vehicle type must be less than 50 characters'),
  
  vehicleBrand: z.string()
    .min(1, 'Vehicle brand is required')
    .max(50, 'Vehicle brand must be less than 50 characters'),
  
  estimatedCost: z.number()
    .min(0, 'Estimated cost cannot be negative')
    .max(100000000, 'Estimated cost is too high')
    .optional(),
  
  actualCost: z.number()
    .min(0, 'Actual cost cannot be negative')
    .max(100000000, 'Actual cost is too high')
    .optional(),
  
  estimatedDuration: z.number()
    .min(0.5, 'Estimated duration must be at least 0.5 hours')
    .max(720, 'Estimated duration cannot exceed 720 hours (30 days)')
    .optional(),
  
  actualDuration: z.number()
    .min(0.5, 'Actual duration must be at least 0.5 hours')
    .max(720, 'Actual duration cannot exceed 720 hours (30 days)')
    .optional(),
  
  notes: z.string()
    .max(500, 'Notes must be less than 500 characters')
    .optional()
})

export const statusUpdateSchema = z.object({
  status: z.enum([
    MaintenanceStatus.CREATED,
    MaintenanceStatus.INSPECTED,
    MaintenanceStatus.REPAIRED,
    MaintenanceStatus.QC,
    MaintenanceStatus.PAYMENT,
    MaintenanceStatus.COMPLETED
  ], {
    message: 'Please select a valid maintenance status'
  }),
  
  staffName: z.string()
    .min(1, 'Staff name is required')
    .max(100, 'Staff name must be less than 100 characters'),
  
  notes: z.string()
    .max(250, 'Notes must be less than 250 characters')
    .optional()
})

// Utility functions
export const getStatusColor = (status: MaintenanceStatus): string => {
  switch (status) {
    case MaintenanceStatus.CREATED:
      return 'bg-gray-100 text-gray-800'
    case MaintenanceStatus.INSPECTED:
      return 'bg-blue-100 text-blue-800'
    case MaintenanceStatus.REPAIRED:
      return 'bg-yellow-100 text-yellow-800'
    case MaintenanceStatus.QC:
      return 'bg-purple-100 text-purple-800'
    case MaintenanceStatus.PAYMENT:
      return 'bg-orange-100 text-orange-800'
    case MaintenanceStatus.COMPLETED:
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export const getStatusDisplayName = (status: MaintenanceStatus): string => {
  switch (status) {
    case MaintenanceStatus.CREATED:
      return 'Dibuat'
    case MaintenanceStatus.INSPECTED:
      return 'Diinspeksi'
    case MaintenanceStatus.REPAIRED:
      return 'Diperbaiki'
    case MaintenanceStatus.QC:
      return 'Quality Control'
    case MaintenanceStatus.PAYMENT:
      return 'Pembayaran'
    case MaintenanceStatus.COMPLETED:
      return 'Selesai'
    default:
      return status
  }
}

export const getStatusOrder = (status: MaintenanceStatus): number => {
  switch (status) {
    case MaintenanceStatus.CREATED: return 1
    case MaintenanceStatus.INSPECTED: return 2
    case MaintenanceStatus.REPAIRED: return 3
    case MaintenanceStatus.QC: return 4
    case MaintenanceStatus.PAYMENT: return 5
    case MaintenanceStatus.COMPLETED: return 6
    default: return 0
  }
}

export const canProgressToStatus = (currentStatus: MaintenanceStatus, newStatus: MaintenanceStatus): boolean => {
  const currentOrder = getStatusOrder(currentStatus)
  const newOrder = getStatusOrder(newStatus)
  
  // Can only progress forward or stay at current status
  return newOrder >= currentOrder
}

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export const formatDuration = (hours: number): string => {
  if (hours < 24) {
    return `${hours} jam`
  }
  const days = Math.floor(hours / 24)
  const remainingHours = hours % 24
  
  if (remainingHours === 0) {
    return `${days} hari`
  }
  return `${days} hari ${remainingHours} jam`
}

// Extended interfaces for detail page
export const MaintenanceLocation = {
  PONDOK_INDAH: 'Pondok Indah',
  KEMBANGAN: 'Kembangan', 
  DEPOK: 'Depok',
  BEKASI: 'Bekasi',
  GRAB_CAKUNG: 'Grab Cakung',
  GRAB_SURABAYA: 'Grab Surabaya'
} as const

export type MaintenanceLocation = typeof MaintenanceLocation[keyof typeof MaintenanceLocation]

export const CustomerType = {
  ELECTRUM: 'electrum',
  PARTNER: 'partner'
} as const

export type CustomerType = typeof CustomerType[keyof typeof CustomerType]

export const SparePartAction = {
  REPAIR: 'repair',
  REPLACE: 'replace'
} as const

export type SparePartAction = typeof SparePartAction[keyof typeof SparePartAction]

// Vehicle information
export interface VehicleInfo {
  plateNumber: string
  vehicleType: string
  vin: string // Vehicle Identity Number
  odometer: number // in kilometers
  location: MaintenanceLocation
}

// Customer information
export interface CustomerInfo {
  name: string
  phoneNumber: string
  type: CustomerType
}

// Activity with detailed timing
export interface MaintenanceActivity {
  id: string
  status: MaintenanceStatus
  staffName: string
  startedAt: string
  completedAt?: string
  notes?: string
  duration?: number // in hours, calculated from start to completion
}

// Spare part entry
export interface SparePart {
  id: string
  name: string
  sku: string
  quantity: number
  unitPrice: number
  action: SparePartAction // repair or replace
  isWarrantyCovered: boolean
  serviceFee: number // labor cost
  notes?: string
}

// Extended maintenance record for detail view
export interface MaintenanceDetail extends Maintenance {
  maintenanceCode: string // unique identifier shown to user
  vehicle: VehicleInfo
  customer?: CustomerInfo // optional - not rented vehicles don't have customers
  activities: MaintenanceActivity[]
  spareParts: SparePart[]
  totalServiceFee: number
  totalSparePartCost: number
  totalCost: number
}

// Form data for spare parts
export interface SparePartFormData {
  name: string
  sku: string
  quantity: number
  unitPrice: number
  action: SparePartAction
  isWarrantyCovered: boolean
  serviceFee: number
  notes?: string
}

// Zod schemas for spare parts
export const sparePartSchema = z.object({
  name: z.string().min(1, 'Nama spare part wajib diisi'),
  sku: z.string().min(1, 'SKU wajib diisi'),
  quantity: z.number().min(1, 'Quantity minimal 1'),
  unitPrice: z.number().min(0, 'Harga tidak boleh negatif'),
  action: z.enum(['repair', 'replace']),
  isWarrantyCovered: z.boolean(),
  serviceFee: z.number().min(0, 'Biaya jasa tidak boleh negatif'),
  notes: z.string().optional()
})

export type SparePartFormSchema = z.infer<typeof sparePartSchema>

// API response for maintenance detail
export interface MaintenanceDetailResponse {
  data: MaintenanceDetail
}