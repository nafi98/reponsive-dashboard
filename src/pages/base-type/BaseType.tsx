import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function BaseType() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Base Types</h1>
          <p className="text-muted-foreground">
            Configure base properties and characteristics
          </p>
        </div>
        <Button>Add Base Type</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Offensive</CardTitle>
            <CardDescription>High attack, low defense</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Attack:</span>
                <span className="text-sm font-medium">85</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Defense:</span>
                <span className="text-sm font-medium">45</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Speed:</span>
                <span className="text-sm font-medium">70</span>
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
            <CardTitle>Defensive</CardTitle>
            <CardDescription>High defense, low speed</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Attack:</span>
                <span className="text-sm font-medium">55</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Defense:</span>
                <span className="text-sm font-medium">90</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Speed:</span>
                <span className="text-sm font-medium">30</span>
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
            <CardTitle>Balanced</CardTitle>
            <CardDescription>Equal stats distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Attack:</span>
                <span className="text-sm font-medium">65</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Defense:</span>
                <span className="text-sm font-medium">65</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Speed:</span>
                <span className="text-sm font-medium">65</span>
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

export default BaseType
