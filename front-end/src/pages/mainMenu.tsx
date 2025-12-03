import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"

export default function MainMenu() {
  type Area = { id: string; name: string }
  const [areas, setAreas] = React.useState<Area[]>([])
  const [newArea, setNewArea] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [creating, setCreating] = React.useState(false)

  const API_BASE = "http://localhost:3000"

  React.useEffect(() => {
    let cancelled = false;
    
    (async () => {
      // load data coming in from backend
      setLoading(true)
      try {
        const res = await fetch(`${API_BASE}/areas`)
        const data = await res.json()
        if (!cancelled && Array.isArray(data)) setAreas(data)
      } catch (e) {
        console.error("Failed to load areas", e)
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()// the "()" at the end is to run the arrow function imideately

    // clean up
    return () => { cancelled = true }
  }, [])

  function addArea() {
    const name = newArea.trim()
    if (!name) return
    if (areas.some(a => a.name.toLowerCase() === name.toLowerCase())) return
    setCreating(true)
    fetch(`${API_BASE}/areas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error('Failed to create')
        const created = await res.json()
        setAreas(prev => [created, ...prev])
        setNewArea("")
      })
      .catch((e) => console.error(e))
      .finally(() => setCreating(false))
  }

  function onCardClick(name: string) {
    // Placeholder for future navigation
    console.log("Open focus area:", name)
  }

  return (
    <div className="min-h-dvh w-full bg-background">
      <div className="mx-auto max-w-5xl px-6 py-8">
        <header className="mb-8 flex items-center justify-between">
          
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Daily Management</h1>
            <p className="text-muted-foreground">Create and organize your focus areas.</p>
          </div>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Focus Areas</CardTitle>
            <CardDescription>Group tasks and progress under areas like Work, Personal, or Today.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <Input
                  value={newArea}
                  onChange={(e) => setNewArea(e.target.value)}
                  placeholder="New focus area name"
                  onKeyDown={(e) => { if (e.key === 'Enter') addArea() }}
                />
                <Button onClick={addArea} disabled={creating}>{creating ? 'Adding...' : 'Add'}</Button>
              </div>
              <Separator />
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {areas.map(({ id, name }) => (
                  <Card
                    key={id}
                    className="cursor-pointer transition hover:shadow"
                    role="button"
                    onClick={() => onCardClick(name)}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-xl">{name}</CardTitle>
                        <Badge variant="secondary">Area</Badge>
                      </div>
                      <CardDescription>Tap to open</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="text-sm text-muted-foreground">Today's progress</div>
                        <Progress value={0} />
                      </div>
                    </CardContent>
                  </Card>
                ))}
                {areas.length === 0 && (
                  <div className="text-sm text-muted-foreground">{loading ? 'Loading…' : 'No focus areas yet.'}</div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
