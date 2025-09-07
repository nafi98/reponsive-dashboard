import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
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

// Types and services
import type { CreateMonsterFormData, BaseType, MonsterType } from './types'
import { createMonsterSchema } from './types'
import { createMonster } from './services/monsterService'
import { fetchBaseTypes } from '../base-type/services/baseTypeService'
import { fetchMonsterTypes } from '../monster-type/services/monsterService'
import { useToast } from '@/components/ui/toast'

export function CreateMonsterPage() {
  const navigate = useNavigate()
  const { toast } = useToast()

  // State for dropdown options
  const [baseTypes, setBaseTypes] = useState<BaseType[]>([])
  const [monsterTypes, setMonsterTypes] = useState<MonsterType[]>([])
  const [loadingOptions, setLoadingOptions] = useState(true)

  // Form setup
  const form = useForm<CreateMonsterFormData>({
    resolver: zodResolver(createMonsterSchema),
    defaultValues: {
      name: '',
      description: '',
      baseType: '',
      monsterTypes: [],
      hp: 1,
      attack: 1,
      def: 1,
      speed: 1,
    },
  })

  // Load dropdown options
  useEffect(() => {
    const loadOptions = async () => {
      try {
        setLoadingOptions(true)
        
        const [baseTypesResponse, monsterTypesResponse] = await Promise.all([
          fetchBaseTypes({ page: 1, limit: 100 }),
          fetchMonsterTypes({ page: 1, limit: 100 })
        ])

        setBaseTypes(baseTypesResponse.data)
        setMonsterTypes(monsterTypesResponse.data)
      } catch (err) {
        console.error('Failed to load form options:', err)
        toast({
          title: 'Error',
          description: 'Failed to load form options. Please refresh the page.',
        })
      } finally {
        setLoadingOptions(false)
      }
    }

    loadOptions()
  }, [toast])

  // Form submission
  const onSubmit = async (data: CreateMonsterFormData) => {
    try {
      await createMonster(data)
      
      toast({
        title: 'Success',
        description: `Monster "${data.name}" has been created successfully.`,
      })
      
      navigate('/dashboard/monster')
    } catch (err) {
      const error = err as Error
      toast({
        title: 'Error',
        description: `Failed to create monster: ${error.message}`,
      })
    }
  }

  // Navigation handler
  const handleBack = () => {
    navigate('/dashboard/monster')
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

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="outline" size="sm" onClick={handleBack}>
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create Monster</h1>
          <p className="text-muted-foreground">
            Add a new monster to your collection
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
                  Enter the monster's name and description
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
                  Select the monster's base type and monster types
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
                        disabled={loadingOptions}
                        onValueChange={field.onChange}
                        defaultValue={field.value}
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
                Set the monster's combat statistics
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
                          min="1"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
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
                          min="1"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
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
                          min="1"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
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
                          min="1"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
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
                  <div>HP: {form.watch('hp')}</div>
                  <div>ATK: {form.watch('attack')}</div>
                  <div>DEF: {form.watch('def')}</div>
                  <div>SPD: {form.watch('speed')}</div>
                  <div className="font-medium">
                    Total: {form.watch('hp') + form.watch('attack') + form.watch('def') + form.watch('speed')}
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
            <Button type="submit" disabled={isSubmitting || loadingOptions}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Monster'
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
