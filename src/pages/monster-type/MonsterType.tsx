import { useState, useEffect, useCallback } from 'react'
import { Search, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

// shadcn/ui components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

// Types and services
import type { MonsterType, MonsterTypeApiError } from './types'
import { fetchMonsterTypes, deleteMonsterType } from './services/monsterService'
import { useToast } from '@/components/ui/toast'

// Debounce hook for search
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

export function MonsterTypePage() {
  // URL search params for persistence
  const [searchParams, setSearchParams] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return {
      search: params.get('search') || '',
      page: parseInt(params.get('page') || '1'),
      limit: parseInt(params.get('limit') || '5')
    }
  })

  // State management
  const [data, setData] = useState<MonsterType[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [totalData, setTotalData] = useState(0)

  // Extract values from searchParams
  const { search, page, limit } = searchParams

  // Update URL when params change
  useEffect(() => {
    const params = new URLSearchParams()
    if (search) params.set('search', search)
    params.set('page', page.toString())
    params.set('limit', limit.toString())
    
    const newUrl = `${window.location.pathname}?${params.toString()}`
    window.history.replaceState({}, '', newUrl)
  }, [search, page, limit])

  // Debounced search to avoid excessive API calls
  const debouncedSearch = useDebounce(search, 500)

  // Fetch data function
  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetchMonsterTypes({
        search: debouncedSearch,
        page,
        limit,
      })

      setData(response.data)
      setTotalData(response.total_data)
    } catch (err) {
      const apiError = err as MonsterTypeApiError
      setError(apiError.message)
      setData([])
      setTotalData(0)
    } finally {
      setLoading(false)
    }
  }, [debouncedSearch, page, limit])

  // Fetch data on component mount and when dependencies change
  useEffect(() => {
    fetchData()
  }, [fetchData])

  // Reset to page 1 when search changes
  useEffect(() => {
    setSearchParams(prev => ({ ...prev, page: 1 }))
  }, [debouncedSearch])

  // Pagination handlers
  const totalPages = Math.ceil(totalData / limit)
  const canGoPrevious = page > 1
  const canGoNext = page < totalPages

  const handlePreviousPage = () => {
    if (canGoPrevious) {
      setSearchParams(prev => ({ ...prev, page: page - 1 }))
    }
  }

  const handleNextPage = () => {
    if (canGoNext) {
      setSearchParams(prev => ({ ...prev, page: page + 1 }))
    }
  }

  // Search handler
  const handleSearchChange = (value: string) => {
    setSearchParams(prev => ({ ...prev, search: value, page: 1 }))
  }

  // Limit change handler
  const handleLimitChange = (value: string) => {
    setSearchParams(prev => ({ ...prev, limit: parseInt(value), page: 1 }))
  }

  // Delete dialog state
  const [deleteTarget, setDeleteTarget] = useState<MonsterType | null>(null)
  const [deleting, setDeleting] = useState(false)
  const { toast } = useToast()

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <div className="space-y-4">
      {/* Desktop/Tablet Loading */}
      <div className="hidden md:block">
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Skeleton className="h-4 w-32" />
                  </TableCell>
                  <TableCell className="text-right">
                    <Skeleton className="h-8 w-16 ml-auto" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Mobile Loading */}
      <div className="md:hidden space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <Card key={index}>
            <CardHeader>
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-4 w-32" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-16" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  // Error state component
  const ErrorState = () => (
    <div className="flex flex-col items-center justify-center py-12 space-y-4">
      <AlertCircle className="h-12 w-12 text-muted-foreground" />
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold">Error Loading Monster Types</h3>
        <p className="text-muted-foreground max-w-md">
          {error}
        </p>
        <Button onClick={fetchData} variant="outline">
          Try Again
        </Button>
      </div>
    </div>
  )

  // Empty state component
  const EmptyState = () => (
    <div className="flex flex-col items-center justify-center py-12 space-y-4">
      <Search className="h-12 w-12 text-muted-foreground" />
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold">No Monster Types Found</h3>
        <p className="text-muted-foreground">
          {search ? `No results found for "${search}"` : 'No monster types available'}
        </p>
      </div>
    </div>
  )

  const navigate = useNavigate()

  const handleAdd = () => navigate('/dashboard/monster-type/create')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Monster Types</h1>
          <p className="text-muted-foreground">
            Manage different types of monsters in the system
          </p>
        </div>
  <Button onClick={handleAdd}>Add Monster Type</Button>
      </div>

      {/* Search */}
      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search monster types..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <LoadingSkeleton />
      ) : error ? (
        <ErrorState />
      ) : data.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-4">
          {/* Desktop/Tablet Table View */}
          <div className="hidden md:block">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.map((monsterType) => (
                    <TableRow key={monsterType.id} className="hover:cursor-pointer" onClick={() => navigate(`/dashboard/monster-type/${monsterType.id}`)}>
                      <TableCell className="font-medium">
                        {monsterType.name}
                      </TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); navigate(`/dashboard/monster-type/${monsterType.id}/edit`) }}>
                          Edit
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="destructive" size="sm" onClick={(e) => { e.stopPropagation(); setDeleteTarget(monsterType) }}>
                              Delete
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Delete Monster Type</DialogTitle>
                              <DialogDescription>Are you sure you want to delete "{monsterType.name}"? This action cannot be undone.</DialogDescription>
                            </DialogHeader>
                            <DialogFooter>
                              <div className="flex items-center justify-end space-x-2">
                                <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
                                <Button variant="destructive" onClick={async () => {
                                  if (!deleteTarget) return
                                  setDeleting(true)
                                  try {
                                    const res = await deleteMonsterType(deleteTarget.id)
                                    toast({ title: 'Deleted', description: `${res.name} removed.` })
                                    setDeleteTarget(null)
                                    fetchData()
                                  } catch (err: unknown) {
                                    const message = err instanceof Error ? err.message : 'Failed to delete'
                                    toast({ title: 'Error', description: message })
                                  } finally {
                                    setDeleting(false)
                                  }
                                }}>{deleting ? 'Deleting...' : 'Delete'}</Button>
                              </div>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {data.map((monsterType) => (
              <Card key={monsterType.id}>
                <CardHeader>
                  <CardTitle className="text-lg">{monsterType.name}</CardTitle>
                  <CardDescription>Monster type</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => navigate(`/dashboard/monster-type/${monsterType.id}/edit`)}>
                      Edit
                    </Button>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="destructive" size="sm" onClick={() => setDeleteTarget(monsterType)}>
                          Delete
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Delete Monster Type</DialogTitle>
                          <DialogDescription>Are you sure you want to delete "{monsterType.name}"? This action cannot be undone.</DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                          <div className="flex items-center justify-end space-x-2">
                            <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
                            <Button variant="destructive" onClick={async () => {
                              if (!deleteTarget) return
                              setDeleting(true)
                              try {
                                const res = await deleteMonsterType(deleteTarget.id)
                                toast({ title: 'Deleted', description: `${res.name} removed.` })
                                setDeleteTarget(null)
                                fetchData()
                              } catch (err: unknown) {
                                const message = err instanceof Error ? err.message : 'Failed to delete'
                                toast({ title: 'Error', description: message })
                              } finally {
                                setDeleting(false)
                              }
                            }}>{deleting ? 'Deleting...' : 'Delete'}</Button>
                          </div>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Pagination */}
      {!loading && !error && data.length > 0 && (
        <>
          {/* Mobile Pagination */}
          <div className="flex items-center justify-between md:hidden">
            <div className="flex items-center space-x-2">
              <Select value={limit.toString()} onValueChange={handleLimitChange}>
                <SelectTrigger className="w-16">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="25">25</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                  <SelectItem value="100">100</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-xs text-muted-foreground">per page</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                onClick={handlePreviousPage}
                disabled={!canGoPrevious}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium">
                {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={handleNextPage}
                disabled={!canGoNext}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Desktop Pagination */}
          <div className="hidden md:flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Show:</span>
              <Select value={limit.toString()} onValueChange={handleLimitChange}>
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="25">25</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                  <SelectItem value="100">100</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-sm text-muted-foreground">per page</span>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePreviousPage}
                disabled={!canGoPrevious}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>
              <div className="text-sm font-medium">
                Page {page} of {totalPages}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleNextPage}
                disabled={!canGoNext}
              >
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default MonsterTypePage
