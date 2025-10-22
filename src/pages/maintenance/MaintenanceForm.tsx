import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ArrowLeft, Plus, Trash2, Save, User, AlertCircle } from 'lucide-react'
import { 
  createMaintenance, 
  updateMaintenance, 
  fetchMaintenanceById 
} from './services/maintenanceService'
import { 
  MaintenanceStatus, 
  type MaintenanceFormData, 
  maintenanceFormSchema, 
  getStatusColor, 
  formatCurrency 
} from './types'
import type { Maintenance, StaffAssignment } from './types'

interface MaintenanceFormProps {
  mode: 'create' | 'edit'
}

export function MaintenanceForm({ mode }: MaintenanceFormProps) {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [existingMaintenance, setExistingMaintenance] = useState<Maintenance | null>(null)
  const [staffAssignments, setStaffAssignments] = useState<StaffAssignment[]>([])

  const form = useForm<MaintenanceFormData>({
    resolver: zodResolver(maintenanceFormSchema),
    defaultValues: {
      plateNumber: '',
      customerName: '',
      vehicleBrand: '',
      vehicleType: '',
      status: MaintenanceStatus.CREATED,
      description: '',
      estimatedCost: undefined,
      estimatedDuration: undefined,
      actualCost: undefined,
      actualDuration: undefined,
      notes: ''
    }
  })

  // Load existing maintenance for edit mode
  useEffect(() => {
    if (mode === 'edit' && id) {
      const loadMaintenance = async () => {
        try {
          setLoading(true)
          setError(null)
          
          const maintenance = await fetchMaintenanceById(id)
          setExistingMaintenance(maintenance.data)
          setStaffAssignments(maintenance.data.staffAssignments || [])
          
          // Populate form with existing data
          form.reset({
            plateNumber: maintenance.data.plateNumber,
            customerName: maintenance.data.customerName,
            vehicleBrand: maintenance.data.vehicleBrand || '',
            vehicleType: maintenance.data.vehicleType,
            status: maintenance.data.status,
            description: maintenance.data.description || '',
            estimatedCost: maintenance.data.estimatedCost || undefined,
            estimatedDuration: maintenance.data.estimatedDuration || undefined,
            actualCost: maintenance.data.actualCost || undefined,
            actualDuration: maintenance.data.actualDuration || undefined,
            notes: maintenance.data.notes || ''
          })
        } catch (err) {
          setError('Failed to load maintenance data')
          console.error('Error loading maintenance:', err)
        } finally {
          setLoading(false)
        }
      }

      loadMaintenance()
    }
  }, [mode, id, form])

  // Handle form submission
  const onSubmit = async (data: MaintenanceFormData) => {
    try {
      setLoading(true)
      setError(null)

      if (mode === 'create') {
        // For create, we need to transform the data to match CreateMaintenanceFormData
        const createData = {
          plateNumber: data.plateNumber,
          customerName: data.customerName,
          description: data.description,
          vehicleType: data.vehicleType,
          vehicleBrand: data.vehicleBrand,
          estimatedCost: data.estimatedCost,
          estimatedDuration: data.estimatedDuration,
          initialStaffName: staffAssignments.length > 0 ? staffAssignments[0].staffName : 'Admin'
        }
        await createMaintenance(createData)
      } else if (mode === 'edit' && id) {
        // For update, we need to match UpdateMaintenanceFormData interface
        const updateData = {
          plateNumber: data.plateNumber,
          customerName: data.customerName,
          description: data.description,
          vehicleType: data.vehicleType,
          vehicleBrand: data.vehicleBrand,
          estimatedCost: data.estimatedCost,
          actualCost: data.actualCost,
          estimatedDuration: data.estimatedDuration,
          status: data.status
        }
        await updateMaintenance(id, updateData)
      }

      navigate('/dashboard/maintenance')
    } catch (err) {
      setError(mode === 'create' ? 'Failed to create maintenance' : 'Failed to update maintenance')
      console.error('Error saving maintenance:', err)
    } finally {
      setLoading(false)
    }
  }

  // Add staff assignment
  const addStaffAssignment = () => {
    const newAssignment: StaffAssignment = {
      id: `temp-${Date.now()}`,
      maintenanceId: id || '',
      staffName: '',
      status: form.watch('status'),
      assignedAt: new Date().toISOString(),
      notes: ''
    }
    setStaffAssignments([...staffAssignments, newAssignment])
  }

  // Update staff assignment
  const updateStaffAssignment = (index: number, field: keyof StaffAssignment, value: string) => {
    const updated = [...staffAssignments]
    updated[index] = { ...updated[index], [field]: value }
    setStaffAssignments(updated)
  }

  // Remove staff assignment
  const removeStaffAssignment = (index: number) => {
    setStaffAssignments(staffAssignments.filter((_, i) => i !== index))
  }

  // Handle status change - add new staff assignment when status changes
  const handleStatusChange = (newStatus: MaintenanceStatus) => {
    form.setValue('status', newStatus)
    
    // If status changed and we have existing assignments, add new one
    if (staffAssignments.length > 0 && staffAssignments[staffAssignments.length - 1]?.status !== newStatus) {
      const newAssignment: StaffAssignment = {
        id: `temp-${Date.now()}`,
        maintenanceId: id || '',
        staffName: '',
        status: newStatus,
        assignedAt: new Date().toISOString(),
        notes: ''
      }
      setStaffAssignments([...staffAssignments, newAssignment])
    }
  }

  const statusOptions = Object.values(MaintenanceStatus)
  const currentStatus = form.watch('status')

  if (loading && mode === 'edit') {
    return (
      <div className="container mx-auto p-6">
        <Card>
          <CardContent className="pt-6">
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" onClick={() => navigate('/dashboard/maintenance')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali
        </Button>
        <div>
          <h1 className="text-3xl font-bold">
            {mode === 'create' ? 'Tambah Maintenance' : 'Edit Maintenance'}
          </h1>
          <p className="text-muted-foreground">
            {mode === 'create' 
              ? 'Buat maintenance motor baru' 
              : `Edit maintenance ${existingMaintenance?.plateNumber}`
            }
          </p>
        </div>
      </div>

      {error && (
        <Alert className="mb-6 border-destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle>Informasi Dasar</CardTitle>
                <CardDescription>
                  Data kendaraan dan customer
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="plateNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Plat Nomor</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Contoh: B 1234 XYZ" 
                          {...field}
                          className="uppercase"
                          onChange={(e) => field.onChange(e.target.value.toUpperCase())}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="customerName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nama Customer</FormLabel>
                      <FormControl>
                        <Input placeholder="Nama lengkap customer" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="vehicleBrand"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Merk Motor</FormLabel>
                        <FormControl>
                          <Input placeholder="Honda, Yamaha, dll" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="vehicleType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tipe Motor</FormLabel>
                        <FormControl>
                          <Input placeholder="Beat, Vario, dll" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Deskripsi Kerusakan</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Jelaskan masalah pada motor..."
                          rows={3}
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Status and Estimates */}
            <Card>
              <CardHeader>
                <CardTitle>Status & Estimasi</CardTitle>
                <CardDescription>
                  Status maintenance dan perkiraan biaya/waktu
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                      <Select 
                        value={field.value} 
                        onValueChange={(value) => handleStatusChange(value as MaintenanceStatus)}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue>
                              {field.value && (
                                <Badge className={getStatusColor(field.value)}>
                                  {field.value}
                                </Badge>
                              )}
                            </SelectValue>
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {statusOptions.map((status) => (
                            <SelectItem key={status} value={status}>
                              <Badge className={getStatusColor(status)}>
                                {status}
                              </Badge>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="estimatedCost"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Estimasi Biaya</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="0"
                            {...field}
                            onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                          />
                        </FormControl>
                        {field.value && (
                          <p className="text-sm text-muted-foreground">
                            {formatCurrency(field.value)}
                          </p>
                        )}
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="estimatedDuration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Estimasi Durasi (hari)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="0"
                            {...field}
                            onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Actual costs - only show for completed status */}
                {currentStatus === MaintenanceStatus.COMPLETED && (
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="actualCost"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Biaya Aktual</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="0"
                              {...field}
                              onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                            />
                          </FormControl>
                          {field.value && (
                            <p className="text-sm text-muted-foreground">
                              {formatCurrency(field.value)}
                            </p>
                          )}
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="actualDuration"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Durasi Aktual (hari)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="0"
                              {...field}
                              onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Catatan Tambahan</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Catatan internal..."
                          rows={3}
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </div>

          {/* Staff Assignments */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Penugasan Staff</CardTitle>
                  <CardDescription>
                    Daftar staff yang bertanggung jawab pada setiap tahap
                  </CardDescription>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={addStaffAssignment}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Tambah Staff
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {staffAssignments.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <User className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>Belum ada staff ditugaskan</p>
                  <p className="text-sm">Klik "Tambah Staff" untuk menambah penugasan</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {staffAssignments.map((assignment, index) => (
                    <Card key={assignment.id || index} className="border-2">
                      <CardContent className="pt-4">
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                          <div>
                            <Label>Nama Staff</Label>
                            <Input
                              value={assignment.staffName}
                              onChange={(e) => updateStaffAssignment(index, 'staffName', e.target.value)}
                              placeholder="Nama staff"
                            />
                          </div>
                          
                          <div>
                            <Label>Status</Label>
                            <Select
                              value={assignment.status}
                              onValueChange={(value) => updateStaffAssignment(index, 'status', value)}
                            >
                              <SelectTrigger>
                                <SelectValue>
                                  <Badge className={getStatusColor(assignment.status)}>
                                    {assignment.status}
                                  </Badge>
                                </SelectValue>
                              </SelectTrigger>
                              <SelectContent>
                                {statusOptions.map((status) => (
                                  <SelectItem key={status} value={status}>
                                    <Badge className={getStatusColor(status)}>
                                      {status}
                                    </Badge>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          <div>
                            <Label>Tanggal Ditugaskan</Label>
                            <Input
                              type="datetime-local"
                              value={assignment.assignedAt.slice(0, 16)}
                              onChange={(e) => updateStaffAssignment(index, 'assignedAt', e.target.value)}
                            />
                          </div>

                          <div className="flex items-end">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeStaffAssignment(index)}
                              className="w-full"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Hapus
                            </Button>
                          </div>
                        </div>

                        <div className="mt-4">
                          <Label>Catatan</Label>
                          <Textarea
                            value={assignment.notes || ''}
                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => updateStaffAssignment(index, 'notes', e.target.value)}
                            placeholder="Catatan untuk penugasan ini..."
                            rows={2}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-end gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/dashboard/maintenance')}
            >
              Batal
            </Button>
            <Button type="submit" disabled={loading}>
              <Save className="mr-2 h-4 w-4" />
              {loading 
                ? (mode === 'create' ? 'Menyimpan...' : 'Mengupdate...') 
                : (mode === 'create' ? 'Simpan Maintenance' : 'Update Maintenance')
              }
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}

// Individual page components for routing
export function CreateMaintenancePage() {
  return <MaintenanceForm mode="create" />
}

export function EditMaintenancePage() {
  return <MaintenanceForm mode="edit" />
}