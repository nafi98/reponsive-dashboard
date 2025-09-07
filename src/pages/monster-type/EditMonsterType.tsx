import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { fetchMonsterTypeById, updateMonsterType } from './services/monsterService'
import { useToast } from '@/components/ui/toast'
import type { MonsterType } from './types'

const schema = z.object({
  name: z.string().min(1, 'Name is required')
})

type EditForm = z.infer<typeof schema>

export default function EditMonsterTypePage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<EditForm>({
    resolver: zodResolver(schema),
  })
  const { toast } = useToast()
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!id) return
    fetchMonsterTypeById(id).then((d) => {
      reset({ name: d.name })
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [id, reset])

  const onSubmit = async (values: Partial<MonsterType>) => {
    if (!id) return
    setSubmitting(true)
    try {
      const updated = await updateMonsterType(id, { name: values.name as string })
      toast({ title: 'Saved', description: `${updated.name} updated.` })
      navigate(`/dashboard/monster-type/${id}`)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update'
      toast({ title: 'Error', description: message })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="py-12">Loading...</div>

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Edit Monster Type</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <Input {...register('name')} />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>
            <div className="flex items-center justify-end space-x-2">
              <Button type="button" variant="ghost" onClick={() => navigate('/dashboard/monster-type')}>Back</Button>
              <Button type="submit" disabled={submitting}>{submitting ? 'Saving...' : 'Save'}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
