import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dumbbell, Timer, Repeat } from "lucide-react"

export default function MemberRoutinePage() {
  // TODO: Fetch from API
  const exercises = [
    { id: "1", name: "Press de Banca", sets: 4, reps: "8-10", rest: "90s", completed: false },
    { id: "2", name: "Sentadilla", sets: 4, reps: "10-12", rest: "120s", completed: false },
    { id: "3", name: "Peso Muerto", sets: 3, reps: "6-8", rest: "180s", completed: true },
    { id: "4", name: "Press Militar", sets: 3, reps: "10-12", rest: "90s", completed: false },
  ]

  return (
    <div className="p-4 space-y-4">
      <Card className="border-primary bg-gradient-to-br from-primary to-teal-50">
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold text-primary mb-2">Rutina de Fuerza A</h2>
          <p className="text-primary">Día 1 - Push</p>
          <div className="flex items-center gap-4 mt-4 text-sm text-primary">
            <span className="flex items-center gap-1">
              <Dumbbell className="h-4 w-4" />4 ejercicios
            </span>
            <span className="flex items-center gap-1">
              <Timer className="h-4 w-4" />
              60 min aprox.
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {exercises.map((exercise, index) => (
          <Card key={exercise.id} className={`border-primary-foreground ${exercise.completed ? "opacity-60" : ""}`}>
            <CardHeader className="pb-3">
              <div className="flex items-start gap-3">
                <Checkbox checked={exercise.completed} className="mt-1" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base text-primary-foreground">
                      {index + 1}. {exercise.name}
                    </CardTitle>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-sm text-primary-foreground">
                    <span className="flex items-center gap-1">
                      <Repeat className="h-4 w-4" />
                      {exercise.sets} series
                    </span>
                    <span>{exercise.reps} reps</span>
                    <span className="flex items-center gap-1">
                      <Timer className="h-4 w-4" />
                      {exercise.rest}
                    </span>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Button className="w-full bg-accent hover:bg-primary primary-foreground h-12">Completar Entrenamiento</Button>
    </div>
  )
}
