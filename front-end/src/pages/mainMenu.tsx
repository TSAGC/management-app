import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"

export default function MainMenu() {
  const [areas, setAreas] = React.useState<string[]>([])
  const [newArea, setNewArea] = React.useState("")

  React.useEffect(() => {
    const stored = localStorage.getItem("focusAreas")
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) setAreas(parsed)
      } catch {}
    } else {
      const initial = ["Work", "Personal", "Today"]
      setAreas(initial)
      localStorage.setItem("focusAreas", JSON.stringify(initial))
    }
  }, [])

  React.useEffect(() => {
    localStorage.setItem("focusAreas", JSON.stringify(areas))
  }, [areas])

  function addArea() {
    const name = newArea.trim()
    if (!name) return
    if (areas.some(a => a.toLowerCase() === name.toLowerCase())) return
    setAreas(prev => [name, ...prev])
    setNewArea("")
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
          <div className="flex items-center gap-2">
            <Badge>v0.1</Badge>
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
                <Button onClick={addArea}>Add</Button>
              </div>
              <Separator />
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {areas.map((name) => (
                  <Card
                    key={name}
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
                  <div className="text-sm text-muted-foreground">No focus areas yet. Create one above.</div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
