import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeft, Edit } from 'lucide-react'

// shadcn/ui components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'

// Types and services
import type { Monster } from './types'
import { fetchMonsterById } from './services/monsterService'

export function MonsterDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  // State management
  const [monster, setMonster] = useState<Monster | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch monster data
  useEffect(() => {
    const loadMonster = async () => {
      if (!id) {
        setError('Monster ID is required')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)
        const data = await fetchMonsterById(id)
        setMonster(data)
      } catch (err) {
        const error = err as Error
        setError(error.message)
        setMonster(null)
      } finally {
        setLoading(false)
      }
    }

    loadMonster()
  }, [id])

  // Navigation handlers
  const handleBack = () => {
    navigate('/dashboard/monster')
  }

  const handleEdit = () => {
    if (monster) {
      navigate(`/dashboard/monster/${monster.id}/edit`)
    }
  }

  // Loading skeleton
  const LoadingSkeleton = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Skeleton className="h-9 w-20" />
        <Skeleton className="h-8 w-48" />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-32" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-20 w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-24" />
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-4 w-24" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <LoadingSkeleton />
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Button variant="outline" size="sm" onClick={handleBack}>
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>
        <Card>
          <CardContent className="flex items-center justify-center py-8">
            <div className="text-center space-y-3">
              <div className="text-lg font-semibold text-destructive">Error</div>
              <div className="text-sm text-muted-foreground">{error}</div>
              <Button variant="outline" onClick={handleBack}>
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!monster) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Button variant="outline" size="sm" onClick={handleBack}>
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>
        <Card>
          <CardContent className="flex items-center justify-center py-8">
            <div className="text-center space-y-3">
              <div className="text-lg font-semibold">Monster not found</div>
              <div className="text-sm text-muted-foreground">
                The monster you're looking for doesn't exist or has been deleted.
              </div>
              <Button variant="outline" onClick={handleBack}>
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={handleBack}>
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{monster.name}</h1>
            <div className="flex items-center space-x-2 mt-1">
              <Badge variant={monster.catched ? "default" : "secondary"}>
                {monster.catched ? "Caught" : "Wild"}
              </Badge>
            </div>
          </div>
        </div>
        <Button onClick={handleEdit}>
          <Edit className="h-4 w-4 mr-2" />
          Edit Monster
        </Button>
      </div>

      {/* Content Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Description */}
        <Card className="md:col-span-2 lg:col-span-2">
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {monster.description}
            </p>
          </CardContent>
        </Card>

        {/* Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Stats</CardTitle>
            <CardDescription>Combat statistics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="text-sm text-muted-foreground">HP</div>
                <div className="text-2xl font-bold text-red-600">{monster.hp}</div>
              </div>
              <div className="space-y-1">
                <div className="text-sm text-muted-foreground">Attack</div>
                <div className="text-2xl font-bold text-orange-600">{monster.attack}</div>
              </div>
              <div className="space-y-1">
                <div className="text-sm text-muted-foreground">Defense</div>
                <div className="text-2xl font-bold text-blue-600">{monster.def}</div>
              </div>
              <div className="space-y-1">
                <div className="text-sm text-muted-foreground">Speed</div>
                <div className="text-2xl font-bold text-green-600">{monster.speed}</div>
              </div>
            </div>
            
            {/* Total Stats */}
            <div className="pt-4 border-t">
              <div className="space-y-1">
                <div className="text-sm text-muted-foreground">Total Stats</div>
                <div className="text-xl font-bold">
                  {monster.hp + monster.attack + monster.def + monster.speed}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Base Type */}
        <Card>
          <CardHeader>
            <CardTitle>Base Type</CardTitle>
            <CardDescription>Primary type classification</CardDescription>
          </CardHeader>
          <CardContent>
            <Badge variant="outline" className="text-base px-4 py-2">
              {monster.baseType.name}
            </Badge>
          </CardContent>
        </Card>

        {/* Monster Types */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Monster Types</CardTitle>
            <CardDescription>Type classifications and attributes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {monster.monsterTypes.map((type) => (
                <Badge key={type.id} variant="secondary" className="text-base px-4 py-2">
                  {type.name}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Information */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Combat Effectiveness */}
        <Card>
          <CardHeader>
            <CardTitle>Combat Analysis</CardTitle>
            <CardDescription>Strength and weakness analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="text-sm font-medium">Primary Role</div>
              <div className="text-sm text-muted-foreground">
                {monster.attack > monster.def ? (
                  monster.speed > monster.hp ? "Glass Cannon" : "Attacker"
                ) : monster.def > monster.hp ? (
                  "Tank"
                ) : (
                  "Balanced"
                )}
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="text-sm font-medium">Best Stat</div>
              <div className="text-sm text-muted-foreground">
                {Math.max(monster.hp, monster.attack, monster.def, monster.speed) === monster.hp && "Health Points"}
                {Math.max(monster.hp, monster.attack, monster.def, monster.speed) === monster.attack && "Attack Power"}
                {Math.max(monster.hp, monster.attack, monster.def, monster.speed) === monster.def && "Defense"}
                {Math.max(monster.hp, monster.attack, monster.def, monster.speed) === monster.speed && "Speed"}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium">Combat Rating</div>
              <div className="text-sm text-muted-foreground">
                {monster.hp + monster.attack + monster.def + monster.speed > 20 ? (
                  "Elite"
                ) : monster.hp + monster.attack + monster.def + monster.speed > 15 ? (
                  "Strong"
                ) : monster.hp + monster.attack + monster.def + monster.speed > 10 ? (
                  "Average"
                ) : (
                  "Weak"
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Monster Information */}
        <Card>
          <CardHeader>
            <CardTitle>Monster Information</CardTitle>
            <CardDescription>Basic details and metadata</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="text-sm font-medium">Monster ID</div>
              <div className="text-sm text-muted-foreground font-mono">
                {monster.id}
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="text-sm font-medium">Status</div>
              <Badge variant={monster.catched ? "default" : "secondary"}>
                {monster.catched ? "Caught" : "Wild"}
              </Badge>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium">Type Count</div>
              <div className="text-sm text-muted-foreground">
                {monster.monsterTypes.length} type{monster.monsterTypes.length !== 1 ? 's' : ''}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
