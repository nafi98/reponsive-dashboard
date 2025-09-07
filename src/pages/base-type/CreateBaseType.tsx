import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

// shadcn/ui components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

// Types and services
import type { CreateBaseTypeFormData } from './types'
import { createBaseTypeSchema } from './types'
import { createBaseType } from './services/baseTypeService'
import { useToast } from '@/components/ui/toast'

export function CreateBaseType() {
  const navigate = useNavigate()
  const { toast } = useToast()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<CreateBaseTypeFormData>({
    resolver: zodResolver(createBaseTypeSchema),
    defaultValues: {
      name: ''
    }
  })

  const onSubmit = async (data: CreateBaseTypeFormData) => {
    try {
      const result = await createBaseType(data)
      toast({
        title: 'Success',
        description: `Base type "${result.name}" created successfully.`,
      })
      navigate(`/dashboard/base-type/${result.id}`)
    } catch (err: unknown) {
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Failed to create base type',
      })
    }
  }

  const handleBack = () => {
    navigate('/dashboard/base-type')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon" onClick={handleBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Create Base Type</h1>
          <p className="text-muted-foreground">Add a new base type to the system</p>
        </div>
      </div>

      {/* Form */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Base Type Information</CardTitle>
          <CardDescription>
            Enter the details for the new base type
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
                {isSubmitting ? 'Creating...' : 'Create Base Type'}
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

export default CreateBaseType
