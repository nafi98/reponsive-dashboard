import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export function Monster() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Monsters</h1>
          <p className="text-muted-foreground">
            Manage individual monsters in your collection
          </p>
        </div>
        <Button>Add Monster</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Pikachu
              <Badge variant="secondary">Electric</Badge>
            </CardTitle>
            <CardDescription>The Electric Mouse Pokémon</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Level:</span>
                <span className="text-sm font-medium">25</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">HP:</span>
                <span className="text-sm font-medium">95/95</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Base Type:</span>
                <span className="text-sm font-medium">Offensive</span>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm">Edit</Button>
              <Button variant="outline" size="sm">Delete</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Charizard
              <Badge variant="destructive">Fire</Badge>
            </CardTitle>
            <CardDescription>The Flame Pokémon</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Level:</span>
                <span className="text-sm font-medium">50</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">HP:</span>
                <span className="text-sm font-medium">180/180</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Base Type:</span>
                <span className="text-sm font-medium">Balanced</span>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm">Edit</Button>
              <Button variant="outline" size="sm">Delete</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Blastoise
              <Badge variant="default">Water</Badge>
            </CardTitle>
            <CardDescription>The Shellfish Pokémon</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Level:</span>
                <span className="text-sm font-medium">48</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">HP:</span>
                <span className="text-sm font-medium">195/195</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Base Type:</span>
                <span className="text-sm font-medium">Defensive</span>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm">Edit</Button>
              <Button variant="outline" size="sm">Delete</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Monster
