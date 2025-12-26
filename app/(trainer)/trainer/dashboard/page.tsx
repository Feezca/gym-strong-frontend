import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, ClipboardList, TrendingUp } from "lucide-react"

export default function TrainerDashboard() {
  const stats = [
    { title: "Mis Socios", value: "32", icon: Users, color: "text-emerald-600", bgColor: "bg-emerald-50" },
    { title: "Rutinas Activas", value: "28", icon: ClipboardList, color: "text-blue-600", bgColor: "bg-blue-50" },
    { title: "Entrenamientos Hoy", value: "12", icon: TrendingUp, color: "text-purple-600", bgColor: "bg-purple-50" },
  ]

  return (
    <div className="p-4 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-neutral-900">Bienvenido, Entrenador</h2>
        <p className="text-neutral-600 mt-1">Resumen de tus actividades</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="border-neutral-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-neutral-600 mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-neutral-900">{stat.value}</p>
                  </div>
                  <div className={`${stat.bgColor} p-4 rounded-xl`}>
                    <Icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card className="border-neutral-200">
        <CardHeader>
          <CardTitle className="text-neutral-900">Próximas Sesiones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Users className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-medium text-neutral-900">Socio {i}</p>
                    <p className="text-sm text-neutral-600">{10 + i}:00 AM</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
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
