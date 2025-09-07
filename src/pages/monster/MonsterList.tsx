import { useState, useEffect, useCallback } from 'react'
import { Search, ChevronLeft, ChevronRight, AlertCircle, Filter } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

// shadcn/ui components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

// Types and services
import type { Monster } from './types'
import { fetchMonsters, deleteMonster } from './services/monsterService'
import { fetchMonsterTypes } from '../monster-type/services/monsterService'
import type { MonsterType } from '../monster-type/types'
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

export function MonsterPage() {
  const navigate = useNavigate()
  const { toast } = useToast()

  // URL search params for persistence
  const [searchParams, setSearchParams] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return {
      search: params.get('search') || '',
      types: params.get('types')?.split(',').filter(Boolean) || [],
      sort: (params.get('sort') as 'id' | 'name') || 'name',
      order: (params.get('order') as 'ASC' | 'DESC') || 'ASC',
      page: parseInt(params.get('page') || '1'),
      limit: parseInt(params.get('limit') || '10')
    }
  })

  // State management
  const [data, setData] = useState<Monster[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [totalData, setTotalData] = useState(0)

  // Monster types for filtering
  const [monsterTypes, setMonsterTypes] = useState<MonsterType[]>([])

  // Extract values from searchParams
  const { search, types, sort, order, page, limit } = searchParams

  // Update URL when params change
  useEffect(() => {
    const params = new URLSearchParams()
    if (search) params.set('search', search)
    if (types.length > 0) params.set('types', types.join(','))
    params.set('sort', sort)
    params.set('order', order)
    params.set('page', page.toString())
    params.set('limit', limit.toString())
    
    const newUrl = `${window.location.pathname}?${params.toString()}`
    window.history.replaceState({}, '', newUrl)
  }, [search, types, sort, order, page, limit])

  // Load monster types for filtering
  useEffect(() => {
    const loadMonsterTypes = async () => {
      try {
        const response = await fetchMonsterTypes({ page: 1, limit: 100 })
        setMonsterTypes(response.data)
      } catch (err) {
        console.error('Failed to load monster types:', err)
      }
    }
    loadMonsterTypes()
  }, [])

  // Debounced search to avoid excessive API calls
  const debouncedSearch = useDebounce(search, 500)

  // Fetch data function
  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetchMonsters({
        search: debouncedSearch,
        types: types.length > 0 ? types : undefined,
        sort,
        order,
        page,
        limit,
      })

      setData(response.data)
      setTotalData(response.total_data)
    } catch (err) {
      const error = err as Error
      setError(error.message)
      setData([])
      setTotalData(0)
    } finally {
      setLoading(false)
    }
  }, [debouncedSearch, types, sort, order, page, limit])

  // Fetch data on component mount and when dependencies change
  useEffect(() => {
    fetchData()
  }, [fetchData])

  // Reset to page 1 when search or filters change
  useEffect(() => {
    setSearchParams(prev => ({ ...prev, page: 1 }))
  }, [debouncedSearch, types, sort, order])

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

  // Filter handlers
  const handleTypeFilter = (typeId: string) => {
    setSearchParams(prev => {
      const newTypes = prev.types.includes(typeId)
        ? prev.types.filter(id => id !== typeId)
        : [...prev.types, typeId]
      return { ...prev, types: newTypes, page: 1 }
    })
  }

  const handleSortChange = (value: string) => {
    const [newSort, newOrder] = value.split('-') as [typeof sort, typeof order]
    setSearchParams(prev => ({ ...prev, sort: newSort, order: newOrder, page: 1 }))
  }

  const handleLimitChange = (value: string) => {
    setSearchParams(prev => ({ ...prev, limit: parseInt(value), page: 1 }))
  }

  // Delete dialog state
  const [deleteTarget, setDeleteTarget] = useState<Monster | null>(null)
  const [deleting, setDeleting] = useState(false)

  // Delete handlers
  const handleDeleteClick = (monster: Monster) => {
    setDeleteTarget(monster)
  }

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return

    setDeleting(true)
    try {
      await deleteMonster(deleteTarget.id)
      setData(prev => prev.filter(item => item.id !== deleteTarget.id))
      setTotalData(prev => prev - 1)
      setDeleteTarget(null)
      toast({
        title: 'Success',
        description: `Monster "${deleteTarget.name}" has been deleted.`,
      })
    } catch (err) {
      const error = err as Error
      toast({
        title: 'Error',
        description: `Failed to delete monster: ${error.message}`,
      })
    } finally {
      setDeleting(false)
    }
  }

  const handleDeleteCancel = () => {
    setDeleteTarget(null)
  }

  // Navigation handlers
  const handleCreateClick = () => {
    navigate('/dashboard/monster/create')
  }

  const handleDetailClick = (monster: Monster) => {
    navigate(`/dashboard/monster/${monster.id}`)
  }

  const handleEditClick = (monster: Monster) => {
    navigate(`/dashboard/monster/${monster.id}/edit`)
  }

  // Get selected monster type names
  const getSelectedTypeNames = () => {
    if (types.length === 0) return 'All Types'
    if (types.length === 1) {
      const type = monsterTypes.find(t => t.id === types[0])
      return type?.name || 'Unknown'
    }
    return `${types.length} types selected`
  }

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <div className="space-y-4">
      {/* Desktop Table Skeleton */}
      <div className="hidden md:block">
        <div className="border rounded-lg">
          <div className="p-4">
            <Skeleton className="h-6 w-40" />
          </div>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="border-t p-4">
              <div className="flex items-center space-x-4">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-8 w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Cards Skeleton */}
      <div className="md:hidden space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-4 w-48" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-6 w-24" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Monsters</h1>
          <p className="text-muted-foreground">
            Manage your monster collection with advanced filtering and search.
          </p>
        </div>
        <Button onClick={handleCreateClick}>
          Create Monster
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search monsters..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Type Filter */}
        <div className="relative">
          <Select 
            value={types.length === 1 ? types[0] : types.length > 1 ? 'multiple' : ''}
            onValueChange={() => {}}
          >
            <SelectTrigger className="w-48">
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4" />
                <span>{getSelectedTypeNames()}</span>
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem 
                value=""
                onClick={() => setSearchParams(prev => ({ ...prev, types: [], page: 1 }))}
              >
                All Types
              </SelectItem>
              {monsterTypes.map((type) => (
                <SelectItem
                  key={type.id}
                  value={type.id}
                  onClick={() => handleTypeFilter(type.id)}
                >
                  <div className="flex items-center justify-between w-full">
                    <span>{type.name}</span>
                    {types.includes(type.id) && (
                      <Badge variant="secondary" className="ml-2">✓</Badge>
                    )}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Sort */}
        <Select value={`${sort}-${order}`} onValueChange={handleSortChange}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name-ASC">Name A-Z</SelectItem>
            <SelectItem value="name-DESC">Name Z-A</SelectItem>
            <SelectItem value="id-ASC">ID Ascending</SelectItem>
            <SelectItem value="id-DESC">ID Descending</SelectItem>
          </SelectContent>
        </Select>

        {/* Page Size */}
        <Select value={limit.toString()} onValueChange={handleLimitChange}>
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
      </div>

      {/* Results count */}
      <div className="text-sm text-muted-foreground">
        {loading ? (
          <Skeleton className="h-4 w-32" />
        ) : error ? (
          <span className="text-destructive">Error loading data</span>
        ) : (
          <span>
            Showing {data.length} of {totalData} monsters
          </span>
        )}
      </div>

      {/* Content */}
      {loading ? (
        <LoadingSkeleton />
      ) : error ? (
        <Card>
          <CardContent className="flex items-center justify-center py-8">
            <div className="text-center space-y-3">
              <AlertCircle className="h-8 w-8 text-muted-foreground mx-auto" />
              <div className="text-sm text-muted-foreground">
                {error}
              </div>
              <Button variant="outline" onClick={fetchData}>
                Try Again
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : data.length === 0 ? (
        <Card>
          <CardContent className="flex items-center justify-center py-8">
            <div className="text-center space-y-3">
              <div className="text-2xl">🔍</div>
              <div className="text-lg font-semibold">No monsters found</div>
              <div className="text-sm text-muted-foreground">
                Try adjusting your search or filters
              </div>
              <Button onClick={handleCreateClick}>
                Create First Monster
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block">
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Base Type</TableHead>
                    <TableHead>Monster Types</TableHead>
                    <TableHead>Stats</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.map((monster) => (
                    <TableRow key={monster.id}>
                      <TableCell className="font-medium">
                        <button
                          onClick={() => handleDetailClick(monster)}
                          className="text-left hover:underline focus:outline-none focus:underline"
                        >
                          {monster.name}
                        </button>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <div className="truncate">
                          {monster.description}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {monster.baseType.name}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {monster.monsterTypes.map((type) => (
                            <Badge key={type.id} variant="secondary">
                              {type.name}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-xs space-y-1">
                          <div>HP: {monster.hp}</div>
                          <div>ATK: {monster.attack}</div>
                          <div>DEF: {monster.def}</div>
                          <div>SPD: {monster.speed}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={monster.catched ? "default" : "secondary"}>
                          {monster.catched ? "Caught" : "Wild"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditClick(monster)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteClick(monster)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {data.map((monster) => (
              <Card key={monster.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">
                        <button
                          onClick={() => handleDetailClick(monster)}
                          className="text-left hover:underline focus:outline-none focus:underline"
                        >
                          {monster.name}
                        </button>
                      </CardTitle>
                      <CardDescription className="line-clamp-2">
                        {monster.description}
                      </CardDescription>
                    </div>
                    <Badge variant={monster.catched ? "default" : "secondary"}>
                      {monster.catched ? "Caught" : "Wild"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Types */}
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">Base Type:</div>
                    <Badge variant="outline">
                      {monster.baseType.name}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">Monster Types:</div>
                    <div className="flex flex-wrap gap-1">
                      {monster.monsterTypes.map((type) => (
                        <Badge key={type.id} variant="secondary">
                          {type.name}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">Stats:</div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>HP: {monster.hp}</div>
                      <div>ATK: {monster.attack}</div>
                      <div>DEF: {monster.def}</div>
                      <div>SPD: {monster.speed}</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditClick(monster)}
                      className="flex-1"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteClick(monster)}
                      className="flex-1"
                    >
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Page {page} of {totalPages}
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePreviousPage}
                  disabled={!canGoPrevious}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleNextPage}
                  disabled={!canGoNext}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Monster</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{deleteTarget?.name}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={handleDeleteCancel}
              disabled={deleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteConfirm}
              disabled={deleting}
            >
              {deleting ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
