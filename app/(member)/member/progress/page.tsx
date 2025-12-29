import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Calendar, Weight } from "lucide-react"

export default function MemberProgressPage() {
  // TODO: Fetch from API
  const progressData = [
    { date: "2025-01-01", weight: 78.5, bodyFat: 18.2 },
    { date: "2025-01-08", weight: 77.8, bodyFat: 17.8 },
    { date: "2025-01-15", weight: 77.2, bodyFat: 17.5 },
    { date: "2025-01-22", weight: 76.9, bodyFat: 17.2 },
  ]

  return (
    <div className="p-4 space-y-4">
      <div>
        <p className="text-2xl font-bold text-primary-foreground">Mi Progreso</p>
        <p className="text-muted-foreground font-medium text-sm mt-1">Seguimiento de tu evolución</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card >
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Weight className="h-4 w-4 text-primary" />
              <p className="text-sm text-primary-foreground">Peso Actual</p>
            </div>
            <p className="text-2xl font-bold text-primary-foreground">76.9 kg</p>
            <p className="text-xs text-primary mt-1">-1.6 kg este mes</p>
          </CardContent>
        </Card>

        <Card >
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-blue-600" />
              <p className="text-sm text-primary-foreground">Grasa Corporal</p>
            </div>
            <p className="text-2xl font-bold text-primary-foreground">17.2%</p>
            <p className="text-xs text-primary mt-1">-1.0% este mes</p>
          </CardContent>
        </Card>
      </div>

      <Card >
        <CardHeader>
          <CardTitle className="text-primary-foreground flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Historial
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {progressData.map((record, index) => (
              <div key={record.date} className="flex items-center justify-between p-3  rounded-lg">
                <div>
                  <p className="font-medium text-primary-foreground">{record.date}</p>
                  <p className="text-xs text-primary-foreground mt-1">Semana {index + 1}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary-foreground">{record.weight} kg</p>
                  <p className="text-xs text-primary-foreground">{record.bodyFat}% grasa</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
