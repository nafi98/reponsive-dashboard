import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

import type { CreateMonsterTypeDto } from './types'
import { createMonsterType } from '@/services/monsterTypeService'

const schema = z.object({
  name: z.string().min(1, 'Name is required')
})

export default function CreateMonsterTypePage() {
  const navigate = useNavigate()
  // use project toast if available; fallback to window.alert
  const toast = (opts: { title?: string; description?: string }) => {
    if (typeof window !== 'undefined') {
      window.alert(`${opts.title ? opts.title + ': ' : ''}${opts.description || ''}`)
    }
  }
  const [submitting, setSubmitting] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<CreateMonsterTypeDto>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: CreateMonsterTypeDto) => {
    setSubmitting(true)
    try {
      const created = await createMonsterType(data)
      toast({ title: 'Created', description: `${created.name} created.` })
      navigate('/dashboard/monster-type')
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create'
      toast({ title: 'Error', description: message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Create Monster Type</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <Input {...register('name')} />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>

            <div className="flex items-center justify-end">
              <Button type="submit" disabled={submitting}>{submitting ? 'Saving...' : 'Create'}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
