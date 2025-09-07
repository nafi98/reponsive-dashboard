import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Plus, Search, Eye, Edit, Trash2 } from 'lucide-react'
import { fetchMonsters, deleteMonster } from './services/monsterService'
import type { Monster, MonsterListParams } from './types'

export function MonsterList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [monsters, setMonsters] = useState<Monster[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [totalCount, setTotalCount] = useState(0)

  // Parse URL params
  const search = searchParams.get('search') || ''
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '10')

  // Update URL params
  const updateSearchParams = (newParams: Partial<MonsterListParams>) => {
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

  // Load monsters
  const loadMonsters = async () => {
    try {
      setLoading(true)
      setError(null)

      const params: MonsterListParams = {
        search: search || undefined,
        page,
        limit,
        sort: 'name',
        order: 'ASC'
      }

      const response = await fetchMonsters(params)
      setMonsters(response.data)
      setTotalCount(response.total_data)
    } catch (err) {
      setError('Failed to load monsters')
      console.error('Error loading monsters:', err)
    } finally {
      setLoading(false)
    }
  }

  // Handle search
  const handleSearch = (searchTerm: string) => {
    updateSearchParams({ search: searchTerm, page: 1 })
  }

  // Handle delete
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this monster?')) {
      return
    }

    try {
      await deleteMonster(id)
      loadMonsters() // Reload the list
    } catch (err) {
      console.error('Error deleting monster:', err)
      alert('Failed to delete monster')
    }
  }

  // Load monsters when params change
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        setError(null)

        const params: MonsterListParams = {
          search: search || undefined,
          page,
          limit,
          sort: 'name',
          order: 'ASC'
        }

        const response = await fetchMonsters(params)
        setMonsters(response.data)
        setTotalCount(response.total_data)
      } catch (err) {
        setError('Failed to load monsters')
        console.error('Error loading monsters:', err)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [search, page, limit])

  const totalPages = Math.ceil(totalCount / limit)

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Monsters</h1>
          <p className="text-muted-foreground">
            Manage your monster collection ({totalCount} total)
          </p>
        </div>
        <Button asChild>
          <Link to="/dashboard/monster/create">
            <Plus className="mr-2 h-4 w-4" />
            Add Monster
          </Link>
        </Button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-sm">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search monsters..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-8"
          />
        </div>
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
            <Button onClick={loadMonsters} className="mt-4">
              Try Again
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Monster List */}
      {!loading && !error && (
        <>
          {/* Desktop/Tablet Table View */}
          <div className="hidden md:block">
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Base Type</TableHead>
                    <TableHead>Monster Types</TableHead>
                    <TableHead>HP</TableHead>
                    <TableHead>ATK</TableHead>
                    <TableHead>DEF</TableHead>
                    <TableHead>SPD</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {monsters.map((monster) => (
                    <TableRow key={monster.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{monster.name}</div>
                          <div className="text-sm text-muted-foreground line-clamp-1">
                            {monster.description}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{monster.baseType.name}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {monster.monsterTypes.slice(0, 2).map((type) => (
                            <Badge key={type.id} variant="outline" className="text-xs">
                              {type.name}
                            </Badge>
                          ))}
                          {monster.monsterTypes.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{monster.monsterTypes.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{monster.hp}</TableCell>
                      <TableCell className="font-medium">{monster.attack}</TableCell>
                      <TableCell className="font-medium">{monster.def}</TableCell>
                      <TableCell className="font-medium">{monster.speed}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={monster.catched ? "default" : "secondary"}
                          className={monster.catched ? "bg-green-600" : ""}
                        >
                          {monster.catched ? "Caught" : "Not Caught"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="sm" asChild>
                            <Link to={`/dashboard/monster/${monster.id}`}>
                              <Eye className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button variant="ghost" size="sm" asChild>
                            <Link to={`/dashboard/monster/${monster.id}/edit`}>
                              <Edit className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDelete(monster.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden">
            <div className="grid gap-4">
              {monsters.map((monster) => (
                <Card key={monster.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{monster.name}</CardTitle>
                        <CardDescription className="line-clamp-2">
                          {monster.description}
                        </CardDescription>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" asChild>
                          <Link to={`/dashboard/monster/${monster.id}`}>
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button variant="ghost" size="sm" asChild>
                          <Link to={`/dashboard/monster/${monster.id}/edit`}>
                            <Edit className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDelete(monster.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {/* Base Type */}
                      <div>
                        <Badge variant="secondary">
                          {monster.baseType.name}
                        </Badge>
                      </div>

                      {/* Monster Types */}
                      {monster.monsterTypes.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {monster.monsterTypes.map((type) => (
                            <Badge key={type.id} variant="outline" className="text-xs">
                              {type.name}
                            </Badge>
                          ))}
                        </div>
                      )}

                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">HP:</span>
                          <span className="font-medium">{monster.hp}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">ATK:</span>
                          <span className="font-medium">{monster.attack}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">DEF:</span>
                          <span className="font-medium">{monster.def}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">SPD:</span>
                          <span className="font-medium">{monster.speed}</span>
                        </div>
                      </div>

                      {/* Caught Status */}
                      <div className="flex justify-between items-center">
                        <Badge 
                          variant={monster.catched ? "default" : "secondary"}
                          className={monster.catched ? "bg-green-600" : ""}
                        >
                          {monster.catched ? "Caught" : "Not Caught"}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              <Button
                variant="outline"
                disabled={page <= 1}
                onClick={() => updateSearchParams({ page: page - 1 })}
              >
                Previous
              </Button>
              
              <div className="flex items-center gap-2">
                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  const pageNum = Math.max(1, Math.min(totalPages - 4, page - 2)) + i
                  if (pageNum > totalPages) return null
                  
                  return (
                    <Button
                      key={pageNum}
                      variant={pageNum === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => updateSearchParams({ page: pageNum })}
                    >
                      {pageNum}
                    </Button>
                  )
                })}
              </div>

              <Button
                variant="outline"
                disabled={page >= totalPages}
                onClick={() => updateSearchParams({ page: page + 1 })}
              >
                Next
              </Button>
            </div>
          )}

          {/* Empty State */}
          {monsters.length === 0 && !loading && (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-muted-foreground mb-4">
                  {search ? 'No monsters found matching your search.' : 'No monsters found.'}
                </p>
                <Button asChild>
                  <Link to="/dashboard/monster/create">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Your First Monster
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

export function MonsterPage() {
  return <MonsterList />
}
