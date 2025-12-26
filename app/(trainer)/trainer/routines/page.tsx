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
          <h2 className="text-2xl font-bold text-neutral-900">Rutinas</h2>
          <p className="text-neutral-600 mt-1">Gestiona las rutinas asignadas</p>
        </div>
        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-3">
        {routines.map((routine) => (
          <Card key={routine.id} className="border-neutral-200">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <Dumbbell className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <CardTitle className="text-base text-neutral-900">{routine.name}</CardTitle>
                    <p className="text-sm text-neutral-600 mt-1">{routine.memberName}</p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-600">{routine.exercises} ejercicios</span>
                <span className="text-neutral-600">Actualizado: {routine.lastUpdated}</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full mt-3 border-emerald-200 text-emerald-700 hover:bg-emerald-50 bg-transparent"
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
