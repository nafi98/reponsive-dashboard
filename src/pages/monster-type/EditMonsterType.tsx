import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { fetchMonsterTypeById, updateMonsterType } from './services/monsterService'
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

  useEffect(() => {
    if (!id) return
    fetchMonsterTypeById(id).then((d) => {
      reset({ name: d.name })
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [id, reset])

  const onSubmit = async (values: Partial<MonsterType>) => {
    if (!id) return
    try {
      await updateMonsterType(id, { name: values.name as string })
      navigate(`/dashboard/monster-type/${id}`)
    } catch {
      // ignore for now; could show toast or set error state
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
              <Button type="submit">Save</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
