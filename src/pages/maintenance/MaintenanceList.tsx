import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Search, Eye, Edit, Trash2, ArrowUpDown, Filter, Download } from 'lucide-react'
import { fetchMaintenances, deleteMaintenance, exportMaintenances } from './services/maintenanceService'
import { MaintenanceStatus, getStatusColor, formatCurrency, formatDuration } from './types'
import type { Maintenance, MaintenanceListParams } from './types'

export function MaintenanceList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [maintenances, setMaintenances] = useState<Maintenance[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [totalCount, setTotalCount] = useState(0)
  const [showFilters, setShowFilters] = useState(false)

  // Parse URL params
  const search = searchParams.get('search') || ''
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '10')
  const selectedStatuses = useMemo(() => searchParams.getAll('status'), [searchParams])
  const customerFilter = searchParams.get('customerName') || ''
  const plateFilter = searchParams.get('plateNumber') || ''
  const sortBy = (searchParams.get('sort') as 'id' | 'plateNumber' | 'customerName' | 'createdAt' | 'status') || 'createdAt'
  const sortOrder = (searchParams.get('order') as 'ASC' | 'DESC') || 'DESC'

  // Update URL params
  const updateSearchParams = (newParams: Partial<MaintenanceListParams>) => {
    const params = new URLSearchParams(searchParams)
    
    Object.entries(newParams).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value)) {
          params.delete(key)
          value.forEach(v => params.append(key, v))
        } else {
          params.set(key, value.toString())
        }
      } else {
        params.delete(key)
      }
    })
    
    setSearchParams(params)
  }

  // Load maintenances when params change
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        setError(null)

        const params: MaintenanceListParams = {
          search: search || undefined,
          status: selectedStatuses.length > 0 ? selectedStatuses as MaintenanceStatus[] : undefined,
          customerName: customerFilter || undefined,
          plateNumber: plateFilter || undefined,
          page,
          limit,
          sort: sortBy,
          order: sortOrder
        }

        const response = await fetchMaintenances(params)
        setMaintenances(response.data)
        setTotalCount(response.total_data)
      } catch (err) {
        setError('Failed to load maintenances')
        console.error('Error loading maintenances:', err)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [search, page, limit, selectedStatuses, customerFilter, plateFilter, sortBy, sortOrder])

  // Handle search
  const handleSearch = (searchTerm: string) => {
    updateSearchParams({ search: searchTerm, page: 1 })
  }

  // Handle sorting
  const handleSort = (newSort: 'id' | 'plateNumber' | 'customerName' | 'createdAt' | 'status') => {
    const newOrder = newSort === sortBy && sortOrder === 'ASC' ? 'DESC' : 'ASC'
    updateSearchParams({ sort: newSort, order: newOrder, page: 1 })
  }

  // Handle status filtering
  const handleStatusFilter = (status: string, checked: boolean) => {
    const newStatuses = checked 
      ? [...selectedStatuses, status] as MaintenanceStatus[]
      : selectedStatuses.filter(s => s !== status) as MaintenanceStatus[]
    updateSearchParams({ status: newStatuses, page: 1 })
  }

  // Handle delete
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this maintenance record?')) {
      return
    }

    try {
      await deleteMaintenance(id)
      // Reload the list
      const params: MaintenanceListParams = {
        search: search || undefined,
        status: selectedStatuses.length > 0 ? selectedStatuses as MaintenanceStatus[] : undefined,
        customerName: customerFilter || undefined,
        plateNumber: plateFilter || undefined,
        page,
        limit,
        sort: sortBy,
        order: sortOrder
      }
      const response = await fetchMaintenances(params)
      setMaintenances(response.data)
      setTotalCount(response.total_data)
    } catch (err) {
      console.error('Error deleting maintenance:', err)
      alert('Failed to delete maintenance')
    }
  }

  // Handle export
  const handleExport = async () => {
    try {
      const params: MaintenanceListParams = {
        search: search || undefined,
        status: selectedStatuses.length > 0 ? selectedStatuses as MaintenanceStatus[] : undefined,
        customerName: customerFilter || undefined,
        plateNumber: plateFilter || undefined
      }
      
      const blob = await exportMaintenances(params)
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `maintenance-report-${new Date().toISOString().split('T')[0]}.csv`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (err) {
      console.error('Error exporting data:', err)
      alert('Failed to export data')
    }
  }

  // Clear all filters
  const clearFilters = () => {
    updateSearchParams({ 
      search: '', 
      status: [], 
      customerName: '', 
      plateNumber: '', 
      page: 1 
    })
  }

  const totalPages = Math.ceil(totalCount / limit)
  const statusOptions = Object.values(MaintenanceStatus)

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Maintenance Motor</h1>
          <p className="text-muted-foreground">
            Kelola maintenance motor ({totalCount} total)
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button asChild>
            <Link to="/dashboard/maintenance/create">
              <Plus className="mr-2 h-4 w-4" />
              Tambah Maintenance
            </Link>
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari maintenance..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-8"
            />
          </div>

          {/* Items per page */}
          <div className="flex items-center gap-2">
            <Label className="text-sm">Show:</Label>
            <Select value={limit.toString()} onValueChange={(value) => updateSearchParams({ limit: parseInt(value), page: 1 })}>
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectContent>
            </Select>
            <Label className="text-sm">items</Label>
          </div>

          {/* Sort */}
          <div className="flex gap-2">
            <Select value={sortBy} onValueChange={(value: 'id' | 'plateNumber' | 'customerName' | 'createdAt' | 'status') => handleSort(value)}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Urutkan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="createdAt">Tanggal Dibuat</SelectItem>
                <SelectItem value="plateNumber">Plat Nomor</SelectItem>
                <SelectItem value="customerName">Customer</SelectItem>
                <SelectItem value="status">Status</SelectItem>
              </SelectContent>
            </Select>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSort(sortBy)}
              className="px-3"
            >
              <ArrowUpDown className="h-4 w-4" />
              {sortOrder}
            </Button>
          </div>

          {/* Filter Toggle */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="shrink-0"
          >
            <Filter className="mr-2 h-4 w-4" />
            Filter
            {(selectedStatuses.length > 0 || customerFilter || plateFilter) && (
              <Badge variant="secondary" className="ml-2">
                {selectedStatuses.length + (customerFilter ? 1 : 0) + (plateFilter ? 1 : 0)}
              </Badge>
            )}
          </Button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Status Filter */}
                <div>
                  <h3 className="text-sm font-medium mb-3">Status</h3>
                  <div className="space-y-2">
                    {statusOptions.map((status) => (
                      <label key={status} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedStatuses.includes(status)}
                          onChange={(e) => handleStatusFilter(status, e.target.checked)}
                          className="rounded border-gray-300"
                        />
                        <Badge className={getStatusColor(status as MaintenanceStatus)}>
                          {status}
                        </Badge>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Customer Filter */}
                <div>
                  <h3 className="text-sm font-medium mb-3">Customer</h3>
                  <Input
                    placeholder="Nama customer..."
                    value={customerFilter}
                    onChange={(e) => updateSearchParams({ customerName: e.target.value, page: 1 })}
                  />
                </div>

                {/* Plate Filter */}
                <div>
                  <h3 className="text-sm font-medium mb-3">Plat Nomor</h3>
                  <Input
                    placeholder="Plat nomor..."
                    value={plateFilter}
                    onChange={(e) => updateSearchParams({ plateNumber: e.target.value, page: 1 })}
                  />
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <Button variant="outline" onClick={clearFilters}>
                  Clear All Filters
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Error State */}
      {error && (
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <p className="text-destructive">{error}</p>
            <Button onClick={() => window.location.reload()} className="mt-4">
              Try Again
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Maintenance List */}
      {!loading && !error && (
        <>
          {/* Desktop/Tablet Table View */}
          <div className="hidden md:block">
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Plat Nomor</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Petugas Terakhir</TableHead>
                    <TableHead>Estimasi</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {maintenances.map((maintenance) => {
                    const latestStaff = maintenance.staffAssignments
                      .sort((a, b) => new Date(b.assignedAt).getTime() - new Date(a.assignedAt).getTime())[0]
                    
                    return (
                      <TableRow key={maintenance.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{maintenance.plateNumber}</div>
                            <div className="text-sm text-muted-foreground">
                              {maintenance.vehicleBrand} {maintenance.vehicleType}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{maintenance.customerName}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(maintenance.status)}>
                            {maintenance.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {latestStaff ? latestStaff.staffName : '-'}
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {maintenance.estimatedCost && (
                              <div>{formatCurrency(maintenance.estimatedCost)}</div>
                            )}
                            {maintenance.estimatedDuration && (
                              <div className="text-muted-foreground">
                                {formatDuration(maintenance.estimatedDuration)}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {new Date(maintenance.createdAt).toLocaleDateString('id-ID')}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button variant="ghost" size="sm" asChild>
                              <Link to={`/dashboard/maintenance/${maintenance.id}`}>
                                <Eye className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button variant="ghost" size="sm" asChild>
                              <Link to={`/dashboard/maintenance/${maintenance.id}/edit`}>
                                <Edit className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleDelete(maintenance.id)}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </Card>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden">
            <div className="grid gap-4">
              {maintenances.map((maintenance) => {
                const latestStaff = maintenance.staffAssignments
                  .sort((a, b) => new Date(b.assignedAt).getTime() - new Date(a.assignedAt).getTime())[0]
                
                return (
                  <Card key={maintenance.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{maintenance.plateNumber}</CardTitle>
                          <CardDescription>
                            {maintenance.customerName} • {maintenance.vehicleBrand} {maintenance.vehicleType}
                          </CardDescription>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" asChild>
                            <Link to={`/dashboard/maintenance/${maintenance.id}`}>
                              <Eye className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button variant="ghost" size="sm" asChild>
                            <Link to={`/dashboard/maintenance/${maintenance.id}/edit`}>
                              <Edit className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDelete(maintenance.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {/* Status */}
                        <div>
                          <Badge className={getStatusColor(maintenance.status)}>
                            {maintenance.status}
                          </Badge>
                        </div>

                        {/* Latest Staff */}
                        {latestStaff && (
                          <div>
                            <span className="text-sm text-muted-foreground">Petugas: </span>
                            <span className="text-sm font-medium">{latestStaff.staffName}</span>
                          </div>
                        )}

                        {/* Estimates */}
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          {maintenance.estimatedCost && (
                            <div>
                              <span className="text-muted-foreground">Estimasi: </span>
                              <span className="font-medium">{formatCurrency(maintenance.estimatedCost)}</span>
                            </div>
                          )}
                          {maintenance.estimatedDuration && (
                            <div>
                              <span className="text-muted-foreground">Durasi: </span>
                              <span className="font-medium">{formatDuration(maintenance.estimatedDuration)}</span>
                            </div>
                          )}
                        </div>

                        {/* Date */}
                        <div className="text-sm text-muted-foreground">
                          Dibuat: {new Date(maintenance.createdAt).toLocaleDateString('id-ID')}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
            {/* Pagination Info */}
            <div className="text-sm text-muted-foreground">
              Showing {maintenances.length > 0 ? ((page - 1) * limit) + 1 : 0} to {Math.min(page * limit, totalCount)} of {totalCount} results
            </div>

            {/* Pagination Controls - only show if more than 1 page */}
            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => updateSearchParams({ page: 1 })}
                >
                  First
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => updateSearchParams({ page: page - 1 })}
                >
                  Previous
                </Button>
                
                <div className="flex items-center gap-1">
                  {[...Array(Math.min(5, totalPages))].map((_, i) => {
                    const pageNum = Math.max(1, Math.min(totalPages - 4, page - 2)) + i
                    if (pageNum > totalPages) return null
                    
                    return (
                      <Button
                        key={pageNum}
                        variant={pageNum === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => updateSearchParams({ page: pageNum })}
                        className="w-10"
                      >
                        {pageNum}
                      </Button>
                    )
                  })}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => updateSearchParams({ page: page + 1 })}
                >
                  Next
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => updateSearchParams({ page: totalPages })}
                >
                  Last
                </Button>
              </div>
            )}
          </div>

          {/* Empty State */}
          {maintenances.length === 0 && !loading && (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-muted-foreground mb-4">
                  {search || selectedStatuses.length > 0 || customerFilter || plateFilter
                    ? 'Tidak ada maintenance yang sesuai dengan filter.'
                    : 'Belum ada maintenance terdaftar.'}
                </p>
                <Button asChild>
                  <Link to="/dashboard/maintenance/create">
                    <Plus className="mr-2 h-4 w-4" />
                    Tambah Maintenance Pertama
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  )
}

export function MaintenancePage() {
  return <MaintenanceList />
}