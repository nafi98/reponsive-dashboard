import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ChevronLeft, Loader2 } from 'lucide-react'

// shadcn/ui components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Skeleton } from '@/components/ui/skeleton'

// Types and services
import type { UpdateMonsterFormData, BaseType, MonsterType, Monster } from './types'
import { updateMonsterSchema } from './types'
import { updateMonster, fetchMonsterById } from './services/monsterService'
import { fetchBaseTypes } from '../base-type/services/baseTypeService'
import { fetchMonsterTypes } from '../monster-type/services/monsterService'
import { useToast } from '@/components/ui/toast'

export function EditMonsterPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { toast } = useToast()

  // State for dropdown options and monster data
  const [baseTypes, setBaseTypes] = useState<BaseType[]>([])
  const [monsterTypes, setMonsterTypes] = useState<MonsterType[]>([])
  const [monster, setMonster] = useState<Monster | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Form setup
  const form = useForm<UpdateMonsterFormData>({
    resolver: zodResolver(updateMonsterSchema),
    defaultValues: {
      name: '',
      description: '',
      baseType: '',
      monsterTypes: [],
      hp: 0,
      attack: 0,
      def: 0,
      speed: 0,
    },
  })

  // Load monster data and dropdown options
  useEffect(() => {
    const loadData = async () => {
      if (!id) {
        setError('Monster ID is required')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)
        
        const [monsterData, baseTypesResponse, monsterTypesResponse] = await Promise.all([
          fetchMonsterById(id),
          fetchBaseTypes({ page: 1, limit: 100 }),
          fetchMonsterTypes({ page: 1, limit: 100 })
        ])

        setMonster(monsterData)
        setBaseTypes(baseTypesResponse.data)
        setMonsterTypes(monsterTypesResponse.data)

        // Set form values
        form.reset({
          name: monsterData.name,
          description: monsterData.description,
          baseType: monsterData.baseType.id,
          monsterTypes: monsterData.monsterTypes.map(type => type.id),
          hp: monsterData.hp,
          attack: monsterData.attack,
          def: monsterData.def,
          speed: monsterData.speed,
        })
      } catch (err) {
        const error = err as Error
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [id, form])

  // Form submission
  const onSubmit = async (data: UpdateMonsterFormData) => {
    if (!id) return

    try {
      await updateMonster(id, data)
      
      toast({
        title: 'Success',
        description: `Monster "${data.name}" has been updated successfully.`,
      })
      
      navigate(`/dashboard/monster/${id}`)
    } catch (err) {
      const error = err as Error
      toast({
        title: 'Error',
        description: `Failed to update monster: ${error.message}`,
      })
    }
  }

  // Navigation handlers
  const handleBack = () => {
    if (id) {
      navigate(`/dashboard/monster/${id}`)
    } else {
      navigate('/dashboard/monster')
    }
  }

  // Handle monster type selection
  const handleMonsterTypeChange = (typeId: string, checked: boolean) => {
    const currentTypes = form.getValues('monsterTypes')
    if (checked) {
      form.setValue('monsterTypes', [...currentTypes, typeId])
    } else {
      form.setValue('monsterTypes', currentTypes.filter(id => id !== typeId))
    }
    form.trigger('monsterTypes')
  }

  const isSubmitting = form.formState.isSubmitting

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
            <Skeleton className="h-4 w-48" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-20 w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-24" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-32 w-full" />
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

  if (error || !monster) {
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
              <div className="text-lg font-semibold text-destructive">
                {error || 'Monster not found'}
              </div>
              <div className="text-sm text-muted-foreground">
                {error || "The monster you're trying to edit doesn't exist or has been deleted."}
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
      <div className="flex items-center space-x-4">
        <Button variant="outline" size="sm" onClick={handleBack}>
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Edit Monster</h1>
          <p className="text-muted-foreground">
            Update {monster.name}'s information
          </p>
        </div>
      </div>

      {/* Form */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>
                  Update the monster's name and description
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter monster name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <textarea
                          placeholder="Enter monster description (minimum 10 characters)"
                          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Provide a detailed description of the monster
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Types */}
            <Card>
              <CardHeader>
                <CardTitle>Types</CardTitle>
                <CardDescription>
                  Update the monster's base type and monster types
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="baseType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Base Type</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a base type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {baseTypes.map((type) => (
                            <SelectItem key={type.id} value={type.id}>
                              {type.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="monsterTypes"
                  render={() => (
                    <FormItem>
                      <div className="mb-4">
                        <FormLabel className="text-base">Monster Types</FormLabel>
                        <FormDescription>
                          Select one or more monster types
                        </FormDescription>
                      </div>
                      <div className="grid grid-cols-1 gap-3 max-h-48 overflow-y-auto">
                        {monsterTypes.map((type) => (
                          <div key={type.id} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id={`type-${type.id}`}
                              checked={form.watch('monsterTypes').includes(type.id)}
                              onChange={(e) => handleMonsterTypeChange(type.id, e.target.checked)}
                              className="h-4 w-4 rounded border-gray-300"
                            />
                            <label htmlFor={`type-${type.id}`} className="text-sm font-normal">
                              {type.name}
                            </label>
                          </div>
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </div>

          {/* Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Combat Stats</CardTitle>
              <CardDescription>
                Update the monster's combat statistics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <FormField
                  control={form.control}
                  name="hp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>HP (Health Points)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="attack"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Attack</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="def"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Defense</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="speed"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Speed</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Stats Summary */}
              <div className="mt-6 p-4 bg-muted rounded-lg">
                <div className="text-sm font-medium mb-2">Stats Summary</div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-sm">
                  <div>HP: {form.watch('hp') || 0}</div>
                  <div>ATK: {form.watch('attack') || 0}</div>
                  <div>DEF: {form.watch('def') || 0}</div>
                  <div>SPD: {form.watch('speed') || 0}</div>
                  <div className="font-medium">
                    Total: {form.watch('hp') + form.watch('attack') + form.watch('def') + form.watch('speed') || 0}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                'Update Monster'
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
