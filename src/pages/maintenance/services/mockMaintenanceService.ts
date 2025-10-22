import type {
  MaintenanceListResponse,
  MaintenanceResponse,
  MaintenanceListParams,
  CreateMaintenanceFormData,
  UpdateMaintenanceFormData,
  StatusUpdateFormData,
  Maintenance,
  StaffAssignment,
  MaintenanceDetail,
  MaintenanceDetailResponse,
  VehicleInfo,
  CustomerInfo,
  MaintenanceActivity,
  SparePart
} from '../types'
import { 
  MaintenanceStatus,
  MaintenanceLocation,
  CustomerType,
  SparePartAction
} from '../types'

// Mock data for development
const mockStaffAssignments: StaffAssignment[] = [
  {
    id: '1',
    maintenanceId: '1',
    status: MaintenanceStatus.CREATED,
    staffName: 'Ahmad Rizky',
    assignedAt: '2025-10-20T08:00:00Z',
    notes: 'Maintenance baru masuk, siap untuk inspeksi'
  },
  {
    id: '2',
    maintenanceId: '1',
    status: MaintenanceStatus.INSPECTED,
    staffName: 'Budi Santoso',
    assignedAt: '2025-10-20T09:30:00Z',
    notes: 'Inspeksi selesai, perlu ganti oli dan rem'
  },
  {
    id: '3',
    maintenanceId: '2',
    status: MaintenanceStatus.CREATED,
    staffName: 'Siti Nurhaliza',
    assignedAt: '2025-10-19T14:00:00Z',
    notes: 'Motor masuk untuk service rutin'
  },
  {
    id: '4',
    maintenanceId: '3',
    status: MaintenanceStatus.CREATED,
    staffName: 'Joko Widodo',
    assignedAt: '2025-10-21T07:15:00Z',
    notes: 'Kerusakan mesin, perlu diagnosa detail'
  },
  {
    id: '5',
    maintenanceId: '3',
    status: MaintenanceStatus.INSPECTED,
    staffName: 'Dewi Sartika',
    assignedAt: '2025-10-21T10:45:00Z',
    notes: 'Diagnosa selesai, perlu overhaul mesin'
  }
]

const mockMaintenances: Maintenance[] = [
  {
    id: '1',
    plateNumber: 'B 1234 XYZ',
    customerName: 'Andi Kurniawan',
    status: MaintenanceStatus.INSPECTED,
    description: 'Service rutin berkala, cek kondisi umum motor dan ganti oli mesin',
    vehicleType: 'H3',
    createdAt: '2025-10-20T08:00:00Z',
    updatedAt: '2025-10-20T09:30:00Z',
    estimatedCost: 350000,
    estimatedDuration: 4,
    staffAssignments: mockStaffAssignments.filter(sa => sa.maintenanceId === '1')
  },
  {
    id: '2',
    plateNumber: 'D 5678 ABC',
    customerName: 'Sari Melati',
    status: MaintenanceStatus.CREATED,
    description: 'Masalah pada sistem rem, bunyi decit saat pengereman',
    vehicleType: 'H1',
    createdAt: '2025-10-19T14:00:00Z',
    updatedAt: '2025-10-19T14:00:00Z',
    estimatedCost: 275000,
    estimatedDuration: 3,
    staffAssignments: mockStaffAssignments.filter(sa => sa.maintenanceId === '2')
  },
  {
    id: '3',
    plateNumber: 'F 9012 DEF',
    customerName: 'Budi Hartono',
    status: MaintenanceStatus.INSPECTED,
    description: 'Mesin sering mati mendadak, kemungkinan masalah karburator atau sistem kelistrikan',
    vehicleType: 'H5',
    createdAt: '2025-10-21T07:15:00Z',
    updatedAt: '2025-10-21T10:45:00Z',
    estimatedCost: 850000,
    estimatedDuration: 8,
    staffAssignments: mockStaffAssignments.filter(sa => sa.maintenanceId === '3')
  },
  {
    id: '4',
    plateNumber: 'B 3456 GHI',
    customerName: 'Lisa Permata',
    status: MaintenanceStatus.REPAIRED,
    description: 'Ganti ban depan dan belakang, tune up mesin',
    vehicleType: 'H3i',
    createdAt: '2025-10-18T10:30:00Z',
    updatedAt: '2025-10-19T16:20:00Z',
    estimatedCost: 650000,
    actualCost: 720000,
    estimatedDuration: 6,
    actualDuration: 7,
    notes: 'Tambahan ganti kampas rem karena sudah tipis',
    staffAssignments: [
      {
        id: '6',
        maintenanceId: '4',
        status: MaintenanceStatus.CREATED,
        staffName: 'Ahmad Rizky',
        assignedAt: '2025-10-18T10:30:00Z',
        notes: 'Motor masuk untuk ganti ban dan tune up'
      },
      {
        id: '7',
        maintenanceId: '4',
        status: MaintenanceStatus.INSPECTED,
        staffName: 'Budi Santoso',
        assignedAt: '2025-10-18T11:00:00Z',
        notes: 'Ban bocor dan kampas rem tipis'
      },
      {
        id: '8',
        maintenanceId: '4',
        status: MaintenanceStatus.REPAIRED,
        staffName: 'Joko Widodo',
        assignedAt: '2025-10-19T08:00:00Z',
        notes: 'Ganti ban dan kampas rem selesai, tune up mesin OK'
      }
    ]
  },
  {
    id: '5',
    plateNumber: 'H 7890 JKL',
    customerName: 'Rudi Setiawan',
    status: MaintenanceStatus.COMPLETED,
    description: 'Service berkala 10,000 km, ganti oli dan filter',
    vehicleType: 'H1',
    createdAt: '2025-10-17T09:00:00Z',
    updatedAt: '2025-10-17T14:30:00Z',
    estimatedCost: 450000,
    actualCost: 425000,
    estimatedDuration: 4,
    actualDuration: 3.5,
    completedAt: '2025-10-17T14:30:00Z',
    notes: 'Service selesai lebih cepat, kondisi motor sangat baik',
    staffAssignments: [
      {
        id: '9',
        maintenanceId: '5',
        status: MaintenanceStatus.CREATED,
        staffName: 'Siti Nurhaliza',
        assignedAt: '2025-10-17T09:00:00Z',
        notes: 'Service rutin 10K km'
      },
      {
        id: '10',
        maintenanceId: '5',
        status: MaintenanceStatus.INSPECTED,
        staffName: 'Dewi Sartika',
        assignedAt: '2025-10-17T09:30:00Z',
        notes: 'Kondisi motor baik, hanya perlu ganti oli'
      },
      {
        id: '11',
        maintenanceId: '5',
        status: MaintenanceStatus.REPAIRED,
        staffName: 'Ahmad Rizky',
        assignedAt: '2025-10-17T11:00:00Z',
        notes: 'Ganti oli dan filter selesai'
      },
      {
        id: '12',
        maintenanceId: '5',
        status: MaintenanceStatus.QC,
        staffName: 'Budi Santoso',
        assignedAt: '2025-10-17T13:00:00Z',
        notes: 'Quality check passed, ready for customer'
      },
      {
        id: '13',
        maintenanceId: '5',
        status: MaintenanceStatus.PAYMENT,
        staffName: 'Lisa Admin',
        assignedAt: '2025-10-17T14:00:00Z',
        notes: 'Pembayaran lunas'
      },
      {
        id: '14',
        maintenanceId: '5',
        status: MaintenanceStatus.COMPLETED,
        staffName: 'Ahmad Rizky',
        assignedAt: '2025-10-17T14:30:00Z',
        notes: 'Motor sudah diserahkan ke customer'
      }
    ]
  },
  {
    id: '6',
    plateNumber: 'E 2468 MNO',
    customerName: 'Maya Sari',
    status: MaintenanceStatus.QC,
    description: 'Perbaikan sistem starter yang bermasalah',
    vehicleType: 'H5',
    createdAt: '2025-10-16T13:45:00Z',
    updatedAt: '2025-10-18T11:20:00Z',
    estimatedCost: 580000,
    actualCost: 620000,
    estimatedDuration: 5,
    actualDuration: 6,
    notes: 'Perlu ganti dinamo starter dan relay',
    staffAssignments: [
      {
        id: '15',
        maintenanceId: '6',
        status: MaintenanceStatus.CREATED,
        staffName: 'Joko Widodo',
        assignedAt: '2025-10-16T13:45:00Z',
        notes: 'Starter tidak berfungsi'
      },
      {
        id: '16',
        maintenanceId: '6',
        status: MaintenanceStatus.INSPECTED,
        staffName: 'Dewi Sartika',
        assignedAt: '2025-10-17T08:00:00Z',
        notes: 'Dinamo starter rusak, perlu diganti'
      },
      {
        id: '17',
        maintenanceId: '6',
        status: MaintenanceStatus.REPAIRED,
        staffName: 'Budi Santoso',
        assignedAt: '2025-10-17T14:30:00Z',
        notes: 'Ganti dinamo starter dan relay selesai'
      },
      {
        id: '18',
        maintenanceId: '6',
        status: MaintenanceStatus.QC,
        staffName: 'Ahmad Rizky',
        assignedAt: '2025-10-18T11:20:00Z',
        notes: 'Testing starter system - working properly'
      }
    ]
  },
  {
    id: '7',
    plateNumber: 'G 1357 PQR',
    customerName: 'Doni Setiawan',
    status: MaintenanceStatus.CREATED,
    description: 'Service berkala 5,000 km, ganti oli dan cek komponen',
    vehicleType: 'H3',
    createdAt: '2025-10-22T08:30:00Z',
    updatedAt: '2025-10-22T08:30:00Z',
    estimatedCost: 400000,
    estimatedDuration: 3,
    staffAssignments: [
      {
        id: '19',
        maintenanceId: '7',
        status: MaintenanceStatus.CREATED,
        staffName: 'Dewi Sartika',
        assignedAt: '2025-10-22T08:30:00Z',
        notes: 'Service rutin 5K km'
      }
    ]
  },
  {
    id: '8',
    plateNumber: 'J 2468 STU',
    customerName: 'Fita Anggraini',
    status: MaintenanceStatus.PAYMENT,
    description: 'Ganti kampas kopling dan setel transmisi',
    vehicleType: 'H1',
    createdAt: '2025-10-15T11:00:00Z',
    updatedAt: '2025-10-20T15:30:00Z',
    estimatedCost: 320000,
    actualCost: 350000,
    estimatedDuration: 2,
    actualDuration: 2.5,
    notes: 'Kampas kopling lebih aus dari perkiraan',
    staffAssignments: [
      {
        id: '20',
        maintenanceId: '8',
        status: MaintenanceStatus.CREATED,
        staffName: 'Joko Widodo',
        assignedAt: '2025-10-15T11:00:00Z',
        notes: 'Motor masuk untuk ganti kampas kopling'
      },
      {
        id: '21',
        maintenanceId: '8',
        status: MaintenanceStatus.INSPECTED,
        staffName: 'Ahmad Rizky',
        assignedAt: '2025-10-15T14:00:00Z',
        notes: 'Kampas kopling aus, transmisi perlu disetel'
      },
      {
        id: '22',
        maintenanceId: '8',
        status: MaintenanceStatus.REPAIRED,
        staffName: 'Budi Santoso',
        assignedAt: '2025-10-16T09:00:00Z',
        notes: 'Ganti kampas kopling dan setel transmisi selesai'
      },
      {
        id: '23',
        maintenanceId: '8',
        status: MaintenanceStatus.QC,
        staffName: 'Dewi Sartika',
        assignedAt: '2025-10-17T13:00:00Z',
        notes: 'QC passed, motor siap diserahkan'
      },
      {
        id: '24',
        maintenanceId: '8',
        status: MaintenanceStatus.PAYMENT,
        staffName: 'Lisa Admin',
        assignedAt: '2025-10-20T15:30:00Z',
        notes: 'Menunggu pembayaran customer'
      }
    ]
  },
  {
    id: '9',
    plateNumber: 'K 9753 VWX',
    customerName: 'Rian Pratama',
    status: MaintenanceStatus.REPAIRED,
    description: 'Perbaikan sistem starter listrik yang tidak berfungsi',
    vehicleType: 'H3i',
    createdAt: '2025-10-19T09:15:00Z',
    updatedAt: '2025-10-21T16:45:00Z',
    estimatedCost: 480000,
    estimatedDuration: 4,
    notes: 'Starter motor rusak, perlu diganti',
    staffAssignments: [
      {
        id: '25',
        maintenanceId: '9',
        status: MaintenanceStatus.CREATED,
        staffName: 'Siti Nurhaliza',
        assignedAt: '2025-10-19T09:15:00Z',
        notes: 'Starter listrik tidak berfungsi'
      },
      {
        id: '26',
        maintenanceId: '9',
        status: MaintenanceStatus.INSPECTED,
        staffName: 'Joko Widodo',
        assignedAt: '2025-10-19T11:30:00Z',
        notes: 'Starter motor rusak total, perlu diganti'
      },
      {
        id: '27',
        maintenanceId: '9',
        status: MaintenanceStatus.REPAIRED,
        staffName: 'Ahmad Rizky',
        assignedAt: '2025-10-20T08:00:00Z',
        notes: 'Ganti starter motor selesai, test OK'
      }
    ]
  },
  {
    id: '10',
    plateNumber: 'L 1122 YZA',
    customerName: 'Nina Marlina',
    status: MaintenanceStatus.INSPECTED,
    description: 'Masalah pada sistem pengereman, rem blong',
    vehicleType: 'H5',
    createdAt: '2025-10-21T14:20:00Z',
    updatedAt: '2025-10-21T16:00:00Z',
    estimatedCost: 750000,
    estimatedDuration: 5,
    notes: 'Urgent - masalah keselamatan',
    staffAssignments: [
      {
        id: '28',
        maintenanceId: '10',
        status: MaintenanceStatus.CREATED,
        staffName: 'Dewi Sartika',
        assignedAt: '2025-10-21T14:20:00Z',
        notes: 'Emergency - rem blong, prioritas tinggi'
      },
      {
        id: '29',
        maintenanceId: '10',
        status: MaintenanceStatus.INSPECTED,
        staffName: 'Budi Santoso',
        assignedAt: '2025-10-21T15:00:00Z',
        notes: 'Master rem bocor, perlu ganti dan bleeding sistem rem'
      }
    ]
  },
  {
    id: '11',
    plateNumber: 'M 3344 BCD',
    customerName: 'Agus Salim',
    status: MaintenanceStatus.QC,
    description: 'Tune up mesin dan ganti busi',
    vehicleType: 'H3',
    createdAt: '2025-10-16T10:00:00Z',
    updatedAt: '2025-10-18T14:30:00Z',
    estimatedCost: 280000,
    actualCost: 265000,
    estimatedDuration: 2,
    actualDuration: 1.5,
    staffAssignments: [
      {
        id: '30',
        maintenanceId: '11',
        status: MaintenanceStatus.CREATED,
        staffName: 'Ahmad Rizky',
        assignedAt: '2025-10-16T10:00:00Z',
        notes: 'Tune up rutin Tiger 2000'
      },
      {
        id: '31',
        maintenanceId: '11',
        status: MaintenanceStatus.INSPECTED,
        staffName: 'Siti Nurhaliza',
        assignedAt: '2025-10-16T11:00:00Z',
        notes: 'Kondisi mesin baik, hanya perlu tune up standar'
      },
      {
        id: '32',
        maintenanceId: '11',
        status: MaintenanceStatus.REPAIRED,
        staffName: 'Joko Widodo',
        assignedAt: '2025-10-17T08:30:00Z',
        notes: 'Tune up dan ganti busi selesai'
      },
      {
        id: '33',
        maintenanceId: '11',
        status: MaintenanceStatus.QC,
        staffName: 'Dewi Sartika',
        assignedAt: '2025-10-18T14:30:00Z',
        notes: 'QC selesai, motor siap diambil'
      }
    ]
  },
  {
    id: '12',
    plateNumber: 'N 5566 EFG',
    customerName: 'Putri Handayani',
    status: MaintenanceStatus.CREATED,
    description: 'Lampu depan mati, kemungkinan masalah kelistrikan',
    vehicleType: 'H1',
    createdAt: '2025-10-22T16:45:00Z',
    updatedAt: '2025-10-22T16:45:00Z',
    estimatedCost: 150000,
    estimatedDuration: 1,
    staffAssignments: [
      {
        id: '34',
        maintenanceId: '12',
        status: MaintenanceStatus.CREATED,
        staffName: 'Budi Santoso',
        assignedAt: '2025-10-22T16:45:00Z',
        notes: 'Lampu depan tidak menyala, cek kelistrikan'
      }
    ]
  }
]

// Utility functions for mock data
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

const generateId = () => Math.random().toString(36).substr(2, 9)

const filterMaintenances = (maintenances: Maintenance[], params: MaintenanceListParams) => {
  let filtered = [...maintenances]

  // Search filter
  if (params.search) {
    const searchTerm = params.search.toLowerCase()
    filtered = filtered.filter(m => 
      m.plateNumber.toLowerCase().includes(searchTerm) ||
      m.customerName.toLowerCase().includes(searchTerm) ||
      m.description.toLowerCase().includes(searchTerm) ||
      m.vehicleType.toLowerCase().includes(searchTerm)
    )
  }

  // Status filter
  if (params.status && params.status.length > 0) {
    filtered = filtered.filter(m => params.status!.includes(m.status))
  }

  // Customer name filter
  if (params.customerName) {
    filtered = filtered.filter(m => 
      m.customerName.toLowerCase().includes(params.customerName!.toLowerCase())
    )
  }

  // Plate number filter
  if (params.plateNumber) {
    filtered = filtered.filter(m => 
      m.plateNumber.toLowerCase().includes(params.plateNumber!.toLowerCase())
    )
  }

  // Sorting
  if (params.sort) {
    filtered.sort((a, b) => {
      let aVal: string | Date, bVal: string | Date
      
      switch (params.sort) {
        case 'plateNumber':
          aVal = a.plateNumber
          bVal = b.plateNumber
          break
        case 'customerName':
          aVal = a.customerName
          bVal = b.customerName
          break
        case 'status':
          aVal = a.status
          bVal = b.status
          break
        case 'createdAt':
        default:
          aVal = new Date(a.createdAt)
          bVal = new Date(b.createdAt)
          break
      }

      if (aVal < bVal) return params.order === 'ASC' ? -1 : 1
      if (aVal > bVal) return params.order === 'ASC' ? 1 : -1
      return 0
    })
  }

  return filtered
}

const paginateData = <T>(data: T[], page: number = 1, limit: number = 10) => {
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  
  return {
    data: data.slice(startIndex, endIndex),
    total_data: data.length,
    current_page: page,
    per_page: limit,
    last_page: Math.ceil(data.length / limit)
  }
}

// Mock API functions
export const mockFetchMaintenances = async (params: MaintenanceListParams = {}): Promise<MaintenanceListResponse> => {
  await delay(800) // Simulate network delay

  const filtered = filterMaintenances(mockMaintenances, params)
  const paginated = paginateData(filtered, params.page, params.limit)

  return paginated
}

export const mockFetchMaintenanceById = async (id: string): Promise<MaintenanceResponse> => {
  await delay(600) // Simulate network delay

  const maintenance = mockMaintenances.find(m => m.id === id)
  
  if (!maintenance) {
    throw new Error(`Maintenance with id ${id} not found`)
  }

  return { data: maintenance }
}

export const mockCreateMaintenance = async (data: CreateMaintenanceFormData): Promise<MaintenanceResponse> => {
  await delay(1000) // Simulate network delay

  const newMaintenance: Maintenance = {
    id: generateId(),
    plateNumber: data.plateNumber,
    customerName: data.customerName,
    status: MaintenanceStatus.CREATED,
    description: data.description,
    vehicleType: data.vehicleType,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    estimatedCost: data.estimatedCost,
    estimatedDuration: data.estimatedDuration,
    staffAssignments: [
      {
        id: generateId(),
        maintenanceId: '',
        status: MaintenanceStatus.CREATED,
        staffName: data.initialStaffName,
        assignedAt: new Date().toISOString(),
        notes: 'Initial maintenance entry'
      }
    ]
  }

  newMaintenance.staffAssignments[0].maintenanceId = newMaintenance.id

  // Add to mock data
  mockMaintenances.unshift(newMaintenance)

  return { data: newMaintenance }
}

export const mockUpdateMaintenance = async (id: string, data: UpdateMaintenanceFormData): Promise<MaintenanceResponse> => {
  await delay(900) // Simulate network delay

  const maintenanceIndex = mockMaintenances.findIndex(m => m.id === id)
  
  if (maintenanceIndex === -1) {
    throw new Error(`Maintenance with id ${id} not found`)
  }

  const existing = mockMaintenances[maintenanceIndex]
  const updated: Maintenance = {
    ...existing,
    plateNumber: data.plateNumber,
    customerName: data.customerName,
    description: data.description,
    vehicleType: data.vehicleType,
    status: data.status,
    estimatedCost: data.estimatedCost,
    actualCost: data.actualCost,
    estimatedDuration: data.estimatedDuration,
    updatedAt: new Date().toISOString(),
    completedAt: data.status === MaintenanceStatus.COMPLETED ? new Date().toISOString() : existing.completedAt
  }

  mockMaintenances[maintenanceIndex] = updated

  return { data: updated }
}

export const mockUpdateMaintenanceStatus = async (id: string, data: StatusUpdateFormData): Promise<MaintenanceResponse> => {
  await delay(700) // Simulate network delay

  const maintenanceIndex = mockMaintenances.findIndex(m => m.id === id)
  
  if (maintenanceIndex === -1) {
    throw new Error(`Maintenance with id ${id} not found`)
  }

  const existing = mockMaintenances[maintenanceIndex]
  
  // Add new staff assignment for status update
  const newAssignment: StaffAssignment = {
    id: generateId(),
    maintenanceId: id,
    status: data.status,
    staffName: data.staffName,
    assignedAt: new Date().toISOString(),
    notes: data.notes
  }

  const updated: Maintenance = {
    ...existing,
    status: data.status,
    updatedAt: new Date().toISOString(),
    completedAt: data.status === MaintenanceStatus.COMPLETED ? new Date().toISOString() : existing.completedAt,
    staffAssignments: [...existing.staffAssignments, newAssignment]
  }

  mockMaintenances[maintenanceIndex] = updated

  return { data: updated }
}

export const mockDeleteMaintenance = async (id: string): Promise<void> => {
  await delay(500) // Simulate network delay

  const index = mockMaintenances.findIndex(m => m.id === id)
  
  if (index === -1) {
    throw new Error(`Maintenance with id ${id} not found`)
  }

  mockMaintenances.splice(index, 1)
}

export const mockBulkUpdateMaintenances = async (ids: string[], updates: Partial<Maintenance>): Promise<MaintenanceListResponse> => {
  await delay(1200) // Simulate network delay

  const updatedMaintenances: Maintenance[] = []

  ids.forEach(id => {
    const index = mockMaintenances.findIndex(m => m.id === id)
    if (index !== -1) {
      mockMaintenances[index] = {
        ...mockMaintenances[index],
        ...updates,
        updatedAt: new Date().toISOString()
      }
      updatedMaintenances.push(mockMaintenances[index])
    }
  })

  return {
    data: updatedMaintenances,
    total_data: updatedMaintenances.length,
    current_page: 1,
    per_page: updatedMaintenances.length,
    last_page: 1
  }
}

export const mockExportMaintenances = async (params: MaintenanceListParams = {}): Promise<Blob> => {
  await delay(1500) // Simulate export processing

  const filtered = filterMaintenances(mockMaintenances, params)
  
  // Create CSV content
  const headers = ['ID', 'Plat Nomor', 'Customer', 'Status', 'Tipe', 'Estimasi Biaya', 'Biaya Aktual', 'Tanggal Dibuat', 'Staff Terakhir']
  const csvContent = [
    headers.join(','),
    ...filtered.map(m => [
      m.id,
      `"${m.plateNumber}"`,
      `"${m.customerName}"`,
      m.status,
      `"${m.vehicleType}"`,
      m.estimatedCost || '',
      m.actualCost || '',
      new Date(m.createdAt).toLocaleDateString('id-ID'),
      `"${m.staffAssignments.length > 0 ? m.staffAssignments[m.staffAssignments.length - 1].staffName : ''}"`
    ].join(','))
  ].join('\n')

  return new Blob([csvContent], { type: 'text/csv;charset=utf-8' })
}

// Customer and staff autocomplete
export const mockSearchCustomers = async (query: string): Promise<string[]> => {
  await delay(300)
  
  const customers = Array.from(new Set(mockMaintenances.map(m => m.customerName)))
  return customers.filter(name => 
    name.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5)
}

export const mockSearchStaff = async (query: string): Promise<string[]> => {
  await delay(300)
  
  const allStaff = Array.from(new Set(mockStaffAssignments.map(sa => sa.staffName)))
  return allStaff.filter(name => 
    name.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5)
}

// Mock detailed maintenance data
const mockVehicleDetails: Record<string, VehicleInfo> = {
  '1': {
    plateNumber: 'B 1234 XYZ',
    vehicleType: 'H3',
    vin: 'EL3H20250001234',
    odometer: 15420,
    location: MaintenanceLocation.PONDOK_INDAH
  },
  '2': {
    plateNumber: 'D 5678 ABC',
    vehicleType: 'H1',
    vin: 'EL1H20250005678',
    odometer: 8750,
    location: MaintenanceLocation.KEMBANGAN
  },
  '3': {
    plateNumber: 'F 9012 DEF',
    vehicleType: 'H5',
    vin: 'EL5H20250009012',
    odometer: 22100,
    location: MaintenanceLocation.DEPOK
  },
  '4': {
    plateNumber: 'B 3456 GHI',
    vehicleType: 'H3i',
    vin: 'EL3I20250003456',
    odometer: 12890,
    location: MaintenanceLocation.BEKASI
  },
  '5': {
    plateNumber: 'H 7890 JKL',
    vehicleType: 'H1',
    vin: 'EL1H20250007890',
    odometer: 18650,
    location: MaintenanceLocation.GRAB_CAKUNG
  },
  '6': {
    plateNumber: 'E 2468 MNO',
    vehicleType: 'H5',
    vin: 'EL5H20250002468',
    odometer: 31200,
    location: MaintenanceLocation.GRAB_SURABAYA
  },
  '7': {
    plateNumber: 'G 1357 PQR',
    vehicleType: 'H3',
    vin: 'EL3H20250001357',
    odometer: 5600,
    location: MaintenanceLocation.PONDOK_INDAH
  },
  '8': {
    plateNumber: 'J 2468 STU',
    vehicleType: 'H1',
    vin: 'EL1H20250002468',
    odometer: 9840,
    location: MaintenanceLocation.KEMBANGAN
  },
  '9': {
    plateNumber: 'K 9753 VWX',
    vehicleType: 'H3i',
    vin: 'EL3I20250009753',
    odometer: 14320,
    location: MaintenanceLocation.DEPOK
  },
  '10': {
    plateNumber: 'L 1122 YZA',
    vehicleType: 'H5',
    vin: 'EL5H20250001122',
    odometer: 28900,
    location: MaintenanceLocation.BEKASI
  },
  '11': {
    plateNumber: 'M 3344 BCD',
    vehicleType: 'H3',
    vin: 'EL3H20250003344',
    odometer: 11250,
    location: MaintenanceLocation.GRAB_CAKUNG
  },
  '12': {
    plateNumber: 'N 5566 EFG',
    vehicleType: 'H1',
    vin: 'EL1H20250005566',
    odometer: 3420,
    location: MaintenanceLocation.GRAB_SURABAYA
  }
}

const mockCustomerDetails: Record<string, CustomerInfo> = {
  '1': {
    name: 'Andi Kurniawan',
    phoneNumber: '+62812-3456-7890',
    type: CustomerType.ELECTRUM
  },
  '2': {
    name: 'Sari Melati',
    phoneNumber: '+62821-9876-5432',
    type: CustomerType.PARTNER
  },
  '3': {
    name: 'Budi Hartono',
    phoneNumber: '+62813-5555-1234',
    type: CustomerType.ELECTRUM
  },
  '4': {
    name: 'Lisa Permata',
    phoneNumber: '+62822-4444-9876',
    type: CustomerType.PARTNER
  },
  '5': {
    name: 'Rudi Setiawan',
    phoneNumber: '+62814-7777-5555',
    type: CustomerType.ELECTRUM
  },
  '6': {
    name: 'Maya Sari',
    phoneNumber: '+62823-8888-3333',
    type: CustomerType.PARTNER
  },
  '7': {
    name: 'Doni Setiawan',
    phoneNumber: '+62815-1111-9999',
    type: CustomerType.ELECTRUM
  },
  '8': {
    name: 'Fita Anggraini',
    phoneNumber: '+62824-2222-7777',
    type: CustomerType.PARTNER
  },
  // IDs 9, 10, 11, 12 don't have customers (not rented vehicles)
}

const mockActivitiesDetails: Record<string, MaintenanceActivity[]> = {
  '1': [
    {
      id: 'act-1-1',
      status: MaintenanceStatus.CREATED,
      staffName: 'Ahmad Rizky',
      startedAt: '2025-10-20T08:00:00Z',
      completedAt: '2025-10-20T08:15:00Z',
      notes: 'Maintenance baru masuk, siap untuk inspeksi',
      duration: 0.25
    },
    {
      id: 'act-1-2',
      status: MaintenanceStatus.INSPECTED,
      staffName: 'Budi Santoso',
      startedAt: '2025-10-20T09:00:00Z',
      completedAt: '2025-10-20T09:30:00Z',
      notes: 'Inspeksi selesai, perlu ganti oli dan rem',
      duration: 0.5
    }
  ],
  '5': [
    {
      id: 'act-5-1',
      status: MaintenanceStatus.CREATED,
      staffName: 'Siti Nurhaliza',
      startedAt: '2025-10-17T09:00:00Z',
      completedAt: '2025-10-17T09:10:00Z',
      notes: 'Service rutin 10K km',
      duration: 0.17
    },
    {
      id: 'act-5-2',
      status: MaintenanceStatus.INSPECTED,
      staffName: 'Dewi Sartika',
      startedAt: '2025-10-17T09:30:00Z',
      completedAt: '2025-10-17T10:00:00Z',
      notes: 'Kondisi motor baik, hanya perlu ganti oli',
      duration: 0.5
    },
    {
      id: 'act-5-3',
      status: MaintenanceStatus.REPAIRED,
      staffName: 'Ahmad Rizky',
      startedAt: '2025-10-17T11:00:00Z',
      completedAt: '2025-10-17T12:30:00Z',
      notes: 'Ganti oli dan filter selesai',
      duration: 1.5
    },
    {
      id: 'act-5-4',
      status: MaintenanceStatus.QC,
      staffName: 'Budi Santoso',
      startedAt: '2025-10-17T13:00:00Z',
      completedAt: '2025-10-17T13:30:00Z',
      notes: 'Quality check passed, ready for customer',
      duration: 0.5
    },
    {
      id: 'act-5-5',
      status: MaintenanceStatus.PAYMENT,
      staffName: 'Lisa Admin',
      startedAt: '2025-10-17T14:00:00Z',
      completedAt: '2025-10-17T14:15:00Z',
      notes: 'Pembayaran lunas',
      duration: 0.25
    },
    {
      id: 'act-5-6',
      status: MaintenanceStatus.COMPLETED,
      staffName: 'Ahmad Rizky',
      startedAt: '2025-10-17T14:30:00Z',
      completedAt: '2025-10-17T14:30:00Z',
      notes: 'Motor sudah diserahkan ke customer',
      duration: 0
    }
  ]
}

const mockSparePartsDetails: Record<string, SparePart[]> = {
  '1': [
    {
      id: 'sp-1-1',
      name: 'Engine Oil Filter',
      sku: 'EL-OF-001',
      quantity: 1,
      unitPrice: 45000,
      action: SparePartAction.REPLACE,
      isWarrantyCovered: true,
      serviceFee: 25000,
      notes: 'Filter oli standar untuk H3'
    },
    {
      id: 'sp-1-2',
      name: 'Brake Pad Set',
      sku: 'EL-BP-003',
      quantity: 1,
      unitPrice: 120000,
      action: SparePartAction.REPLACE,
      isWarrantyCovered: false,
      serviceFee: 50000,
      notes: 'Kampas rem sudah tipis'
    }
  ],
  '4': [
    {
      id: 'sp-4-1',
      name: 'Front Tire',
      sku: 'EL-TF-001',
      quantity: 1,
      unitPrice: 280000,
      action: SparePartAction.REPLACE,
      isWarrantyCovered: false,
      serviceFee: 35000,
      notes: 'Ban depan bocor tidak bisa diperbaiki'
    },
    {
      id: 'sp-4-2',
      name: 'Rear Tire',
      sku: 'EL-TR-001',
      quantity: 1,
      unitPrice: 320000,
      action: SparePartAction.REPLACE,
      isWarrantyCovered: false,
      serviceFee: 35000,
      notes: 'Ganti sekalian untuk balance'
    },
    {
      id: 'sp-4-3',
      name: 'Brake Pad Set',
      sku: 'EL-BP-003',
      quantity: 1,
      unitPrice: 120000,
      action: SparePartAction.REPLACE,
      isWarrantyCovered: true,
      serviceFee: 50000,
      notes: 'Kampas rem sudah tipis'
    }
  ],
  '5': [
    {
      id: 'sp-5-1',
      name: 'Engine Oil',
      sku: 'EL-EO-001',
      quantity: 2,
      unitPrice: 85000,
      action: SparePartAction.REPLACE,
      isWarrantyCovered: true,
      serviceFee: 30000,
      notes: 'Oli mesin berkualitas tinggi'
    },
    {
      id: 'sp-5-2',
      name: 'Oil Filter',
      sku: 'EL-OF-001',
      quantity: 1,
      unitPrice: 45000,
      action: SparePartAction.REPLACE,
      isWarrantyCovered: true,
      serviceFee: 25000,
      notes: 'Filter oli standar'
    }
  ],
  '6': [
    {
      id: 'sp-6-1',
      name: 'Starter Motor',
      sku: 'EL-SM-001',
      quantity: 1,
      unitPrice: 450000,
      action: SparePartAction.REPLACE,
      isWarrantyCovered: false,
      serviceFee: 100000,
      notes: 'Dinamo starter rusak total'
    },
    {
      id: 'sp-6-2',
      name: 'Starter Relay',
      sku: 'EL-SR-001',
      quantity: 1,
      unitPrice: 35000,
      action: SparePartAction.REPLACE,
      isWarrantyCovered: true,
      serviceFee: 25000,
      notes: 'Relay rusak bersamaan dengan starter'
    }
  ]
}

// Generate maintenance detail with comprehensive data
const generateMaintenanceDetail = (maintenance: Maintenance): MaintenanceDetail => {
  const vehicle = mockVehicleDetails[maintenance.id]
  const customer = mockCustomerDetails[maintenance.id]
  const activities = mockActivitiesDetails[maintenance.id] || []
  const spareParts = mockSparePartsDetails[maintenance.id] || []
  
  // Calculate costs
  const totalServiceFee = spareParts.reduce((sum, part) => sum + part.serviceFee, 0)
  const totalSparePartCost = spareParts.reduce((sum, part) => 
    sum + (part.isWarrantyCovered ? 0 : part.unitPrice * part.quantity), 0
  )
  const totalCost = totalServiceFee + totalSparePartCost
  
  return {
    ...maintenance,
    maintenanceCode: `MT-${String(maintenance.id).padStart(6, '0')}`,
    vehicle,
    customer,
    activities,
    spareParts,
    totalServiceFee,
    totalSparePartCost,
    totalCost
  }
}

// Mock API for fetching maintenance detail
export const mockFetchMaintenanceDetail = async (id: string): Promise<MaintenanceDetailResponse> => {
  await delay(800) // Simulate network delay

  const maintenance = mockMaintenances.find(m => m.id === id)
  
  if (!maintenance) {
    throw new Error(`Maintenance with id ${id} not found`)
  }

  const detail = generateMaintenanceDetail(maintenance)
  
  return { data: detail }
}

// Mock API for updating spare parts
export const mockUpdateSpareParts = async (maintenanceId: string, spareParts: SparePart[]): Promise<MaintenanceDetailResponse> => {
  await delay(600) // Simulate network delay

  const maintenance = mockMaintenances.find(m => m.id === maintenanceId)
  
  if (!maintenance) {
    throw new Error(`Maintenance with id ${maintenanceId} not found`)
  }

  // Update the mock data
  mockSparePartsDetails[maintenanceId] = spareParts
  
  const detail = generateMaintenanceDetail(maintenance)
  
  return { data: detail }
}