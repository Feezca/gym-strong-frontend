import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, ClipboardList, TrendingUp } from "lucide-react"

export default function TrainerDashboard() {
  const stats = [
    { title: "Mis Socios", value: "32", icon: Users, color: "text-primary", bgColor: "bg-primary" },
    { title: "Rutinas Activas", value: "28", icon: ClipboardList, color: "text-blue-600", bgColor: "bg-blue-50" },
    { title: "Entrenamientos Hoy", value: "12", icon: TrendingUp, color: "text-purple-600", bgColor: "bg-purple-50" },
  ]

  return (
    <div className="p-4 space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-primary-foreground">Bienvenido, Entrenador</h2>
        <p className="text-muted-foreground mt-1">Resumen de tus actividades</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-primary mb-1">{stat.title}</p>
                    <p className="text-6xl font-bold text-primary">{stat.value}</p>
                  </div>
                  <div className={`bg-background p-4 rounded-xl`}>
                    <Icon className={`h-8 w-8 text-primary`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card >
        <CardHeader>
          <CardTitle className="text-primary">Próximas Sesiones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-accentflex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-primary-foreground">Socio {i}</p>
                    <p className="text-sm text-primary-foreground">{10 + i}:00 AM</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-background bg-primary px-3 py-1 rounded-full">
                  En {i}h
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
