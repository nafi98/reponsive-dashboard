import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, AlertCircle } from 'lucide-react'

// shadcn/ui components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'

// Types and services
import type { UpdateBaseTypeFormData, BaseTypeDetailResponse, BaseTypeApiError } from './types'
import { updateBaseTypeSchema } from './types'
import { fetchBaseTypeById, updateBaseType } from './services/baseTypeService'
import { useToast } from '@/components/ui/toast'

export function EditBaseType() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { toast } = useToast()

  const [baseType, setBaseType] = useState<BaseTypeDetailResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<UpdateBaseTypeFormData>({
    resolver: zodResolver(updateBaseTypeSchema),
    defaultValues: {
      name: ''
    }
  })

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
        reset({
          name: response.name
        })
      } catch (err) {
        const apiError = err as BaseTypeApiError
        setError(apiError.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id, reset])

  const onSubmit = async (data: UpdateBaseTypeFormData) => {
    if (!id || !baseType) return

    try {
      const result = await updateBaseType(id, data)
      toast({
        title: 'Success',
        description: `Base type "${result.name}" updated successfully.`,
      })
      navigate(`/dashboard/base-type/${result.id}`)
    } catch (err: unknown) {
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Failed to update base type',
      })
    }
  }

  const handleBack = () => {
    if (baseType) {
      navigate(`/dashboard/base-type/${baseType.id}`)
    } else {
      navigate('/dashboard/base-type')
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        {/* Header Skeleton */}
        <div className="flex items-center space-x-4">
          <Skeleton className="h-8 w-8" />
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
        </div>

        {/* Form Skeleton */}
        <Card className="max-w-2xl">
          <CardHeader>
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-64" />
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-10 w-full" />
            </div>
            <div className="flex space-x-4">
              <Skeleton className="h-10 w-32" />
              <Skeleton className="h-10 w-20" />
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
          <div>
            <h1 className="text-2xl font-bold">Edit Base Type</h1>
            <p className="text-muted-foreground">Modify base type details</p>
          </div>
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
          <div>
            <h1 className="text-2xl font-bold">Edit Base Type</h1>
            <p className="text-muted-foreground">Modify base type details</p>
          </div>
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
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon" onClick={handleBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Edit Base Type</h1>
          <p className="text-muted-foreground">Modify "{baseType.name}" details</p>
        </div>
      </div>

      {/* Form */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Base Type Information</CardTitle>
          <CardDescription>
            Update the details for this base type
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="Enter base type name"
                {...register('name')}
                aria-invalid={errors.name ? 'true' : 'false'}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="flex items-center space-x-4">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Updating...' : 'Update Base Type'}
              </Button>
              <Button type="button" variant="outline" onClick={handleBack}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default EditBaseType
