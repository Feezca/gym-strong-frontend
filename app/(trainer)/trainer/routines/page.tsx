import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Dumbbell } from "lucide-react"

export default function TrainerRoutinesPage() {
  // TODO: Fetch from API
  const routines = [
    { id: "1", memberName: "Juan Pérez", name: "Rutina Fuerza A", exercises: 6, lastUpdated: "2025-01-15" },
    { id: "2", memberName: "María García", name: "Cardio + Tonificación", exercises: 8, lastUpdated: "2025-01-18" },
    { id: "3", memberName: "Pedro Sánchez", name: "Hipertrofia Push", exercises: 7, lastUpdated: "2025-01-20" },
  ]

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-primary-foreground">Rutinas</h2>
          <p className="text-primary-foreground mt-1">Gestiona las rutinas asignadas</p>
        </div>
        <Button size="sm" className="bg-accent hover:bg-primary primary-foreground">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-3">
        {routines.map((routine) => (
          <Card key={routine.id} className="border-primary-foreground">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-accentflex items-center justify-center">
                    <Dumbbell className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base text-primary-foreground">{routine.name}</CardTitle>
                    <p className="text-sm text-primary-foreground mt-1">{routine.memberName}</p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm">
                <span className="text-primary-foreground">{routine.exercises} ejercicios</span>
                <span className="text-primary-foreground">Actualizado: {routine.lastUpdated}</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full mt-3 border-primary text-primary hover:bg-primary bg-transparent"
              >
                Ver Rutina
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
