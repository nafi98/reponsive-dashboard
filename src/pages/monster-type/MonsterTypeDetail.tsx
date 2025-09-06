import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { fetchMonsterTypeById } from '@/services/monsterTypeService'
import type { MonsterType } from './types'

export default function MonsterTypeDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [data, setData] = useState<MonsterType | null>(null)

  useEffect(() => {
    if (!id) return
    fetchMonsterTypeById(id).then(d => setData(d)).catch(() => setData(null))
  }, [id])

  if (!data) return <div className="py-12">Loading...</div>

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>{data.name}</CardTitle>
          <CardDescription>Monster type detail</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => navigate(`/dashboard/monster-type/${id}/edit`)}>Edit</Button>
            <Button onClick={() => navigate('/dashboard/monster-type')}>Back</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
