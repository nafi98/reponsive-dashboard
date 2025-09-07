import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, AlertCircle } from 'lucide-react'

// shadcn/ui components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

// Types and services
import type { BaseTypeDetailResponse, BaseTypeApiError } from './types'
import { fetchBaseTypeById } from './services/baseTypeService'

export function BaseTypeDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  
  const [baseType, setBaseType] = useState<BaseTypeDetailResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) {
      setError('Base type ID is required')
      setLoading(false)
      return
    }

    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await fetchBaseTypeById(id)
        setBaseType(response)
      } catch (err) {
        const apiError = err as BaseTypeApiError
        setError(apiError.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

  const handleBack = () => {
    navigate('/dashboard/base-type')
  }

  const handleEdit = () => {
    if (baseType) {
      navigate(`/dashboard/base-type/${baseType.id}/edit`)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        {/* Header Skeleton */}
        <div className="flex items-center space-x-4">
          <Skeleton className="h-8 w-8" />
          <Skeleton className="h-8 w-32" />
        </div>

        {/* Content Skeleton */}
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-32" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-6 w-32" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-6 w-24" />
            </div>
            <div className="flex space-x-2">
              <Skeleton className="h-9 w-16" />
              <Skeleton className="h-9 w-16" />
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold">Base Type Details</h1>
        </div>

        {/* Error State */}
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <AlertCircle className="h-12 w-12 text-muted-foreground" />
          <div className="text-center space-y-2">
            <h3 className="text-lg font-semibold">Error Loading Base Type</h3>
            <p className="text-muted-foreground max-w-md">{error}</p>
            <Button onClick={handleBack} variant="outline">
              Back to Base Types
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (!baseType) {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold">Base Type Details</h1>
        </div>

        {/* Not Found State */}
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <AlertCircle className="h-12 w-12 text-muted-foreground" />
          <div className="text-center space-y-2">
            <h3 className="text-lg font-semibold">Base Type Not Found</h3>
            <p className="text-muted-foreground">The requested base type could not be found.</p>
            <Button onClick={handleBack} variant="outline">
              Back to Base Types
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{baseType.name}</h1>
            <p className="text-muted-foreground">Base type details</p>
          </div>
        </div>
        <Button onClick={handleEdit}>Edit Base Type</Button>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>
              Core details of the base type
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Name</label>
              <p className="text-base font-medium">{baseType.name}</p>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">ID</label>
              <p className="text-sm font-mono text-muted-foreground">{baseType.id}</p>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Actions</CardTitle>
            <CardDescription>
              Available actions for this base type
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col space-y-2">
              <Button onClick={handleEdit} className="w-full">
                Edit Base Type
              </Button>
              <Button variant="outline" onClick={handleBack} className="w-full">
                Back to List
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default BaseTypeDetail
