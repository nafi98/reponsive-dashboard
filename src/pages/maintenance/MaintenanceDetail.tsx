import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Edit,
  Clock,
  MapPin,
  User,
  Phone,
  Car,
  Settings,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from 'lucide-react'
import { mockFetchMaintenanceDetail, mockUpdateSpareParts } from './services/mockMaintenanceService'
import type { MaintenanceDetail, SparePart, MaintenanceActivity } from './types'
import { 
  getStatusDisplayName,
  getStatusColor,
  formatDuration,
  CustomerType
} from './types'
import { SparePartsManager } from './components'

export const MaintenanceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  
  const [maintenance, setMaintenance] = useState<MaintenanceDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isEditingParts, setIsEditingParts] = useState(false)

  useEffect(() => {
    if (!id) {
      setError('ID maintenance tidak ditemukan')
      setLoading(false)
      return
    }

    const fetchMaintenance = async () => {
      try {
        setLoading(true)
        const response = await mockFetchMaintenanceDetail(id)
        setMaintenance(response.data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Gagal memuat data maintenance')
      } finally {
        setLoading(false)
      }
    }

    fetchMaintenance()
  }, [id])

  const handleSparePartsUpdate = async (spareParts: SparePart[]) => {
    if (!maintenance) return

    try {
      const response = await mockUpdateSpareParts(maintenance.id, spareParts)
      setMaintenance(response.data)
      setIsEditingParts(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal update spare parts')
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Memuat data maintenance...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error || !maintenance) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Error</h2>
            <p className="text-muted-foreground mb-4">{error || 'Data maintenance tidak ditemukan'}</p>
            <Button onClick={() => navigate('/maintenance')} variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke List
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/maintenance')}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Detail Maintenance</h1>
          <p className="text-muted-foreground">
            {maintenance.maintenanceCode} • {maintenance.vehicle.plateNumber}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-3 space-y-6">
          {/* Maintenance Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Informasi Maintenance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Kode Maintenance
                  </label>
                  <p className="font-mono text-lg">{maintenance.maintenanceCode}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Status Saat Ini
                  </label>
                  <div className="mt-1">
                    <Badge className={getStatusColor(maintenance.status)}>
                      {getStatusDisplayName(maintenance.status)}
                    </Badge>
                  </div>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">
                  Deskripsi
                </label>
                <p className="mt-1">{maintenance.description}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Dibuat:</span>
                  <p>{new Date(maintenance.createdAt).toLocaleString('id-ID')}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Diupdate:</span>
                  <p>{new Date(maintenance.updatedAt).toLocaleString('id-ID')}</p>
                </div>
                {maintenance.completedAt && (
                  <div>
                    <span className="text-muted-foreground">Selesai:</span>
                    <p>{new Date(maintenance.completedAt).toLocaleString('id-ID')}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Vehicle Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Car className="h-5 w-5" />
                Informasi Kendaraan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Nomor Polisi
                  </label>
                  <p className="font-semibold text-lg">{maintenance.vehicle.plateNumber}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Tipe Kendaraan
                  </label>
                  <p className="font-semibold">Electrum {maintenance.vehicle.vehicleType}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    VIN
                  </label>
                  <p className="font-mono">{maintenance.vehicle.vin}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Odometer
                  </label>
                  <p>{maintenance.vehicle.odometer.toLocaleString('id-ID')} km</p>
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    Lokasi Maintenance
                  </label>
                  <p className="font-semibold">{maintenance.vehicle.location}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customer Information */}
          {maintenance.customer && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Informasi Customer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Nama Customer
                    </label>
                    <p className="font-semibold">{maintenance.customer.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                      <Phone className="h-4 w-4" />
                      Nomor Telepon
                    </label>
                    <p>{maintenance.customer.phoneNumber}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Tipe Customer
                    </label>
                    <div className="mt-1">
                      <Badge variant={maintenance.customer.type === CustomerType.ELECTRUM ? 'default' : 'secondary'}>
                        {maintenance.customer.type === CustomerType.ELECTRUM ? 'Electrum' : 'Partner'}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {!maintenance.customer && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Informasi Customer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-4">
                  <p className="text-muted-foreground">
                    Kendaraan ini tidak memiliki customer (tidak disewa)
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column - Activities */}
        <div className="lg:col-span-1 space-y-6">
          {/* Activity Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Activity Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityTimeline activities={maintenance.activities} />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Spare Parts Section */}
      <div className="mt-8">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Spare Parts</CardTitle>
              <Button
                onClick={() => setIsEditingParts(!isEditingParts)}
                variant={isEditingParts ? "outline" : "default"}
                size="sm"
              >
                {isEditingParts ? (
                  <>
                    <XCircle className="h-4 w-4 mr-2" />
                    Batal
                  </>
                ) : (
                  <>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Spare Parts
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <SparePartsManager
              spareParts={maintenance.spareParts}
              isEditable={isEditingParts}
              onUpdate={handleSparePartsUpdate}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Activity Timeline Component
const ActivityTimeline: React.FC<{ activities: MaintenanceActivity[] }> = ({ activities }) => {
  if (activities.length === 0) {
    return (
      <div className="text-center py-4">
        <p className="text-muted-foreground">Belum ada activity</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {activities.map((activity, index) => {
        const isCompleted = !!activity.completedAt
        const duration = activity.duration || 0
        
        return (
          <div key={activity.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className={`rounded-full p-2 ${
                isCompleted ? 'bg-green-100' : 'bg-yellow-100'
              }`}>
                {isCompleted ? (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                ) : (
                  <Clock className="h-5 w-5 text-yellow-600" />
                )}
              </div>
              {index < activities.length - 1 && (
                <div className="w-px h-12 bg-border mt-3" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <Badge className={getStatusColor(activity.status)} variant="outline">
                  {getStatusDisplayName(activity.status)}
                </Badge>
                {duration > 0 && (
                  <span className="text-sm text-muted-foreground">
                    {formatDuration(duration)}
                  </span>
                )}
              </div>
              <p className="text-base font-semibold">{activity.staffName}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {new Date(activity.startedAt).toLocaleString('id-ID')}
                {activity.completedAt && activity.completedAt !== activity.startedAt && (
                  <> - {new Date(activity.completedAt).toLocaleString('id-ID')}</>
                )}
              </p>
              {activity.notes && (
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {activity.notes}
                </p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default MaintenanceDetailPage