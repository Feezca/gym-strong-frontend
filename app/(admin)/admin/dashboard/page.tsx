import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, CreditCard, TrendingUp, Package } from "lucide-react"

export default function AdminDashboard() {
  // TODO: Fetch real data from API
  const stats = [
    {
      title: "Socios Activos",
      value: "247",
      change: "+12%",
      icon: Users,
      color: "text-primary",
      bgColor: "bg-primary",
    },
    {
      title: "Ingresos del Mes",
      value: "$18,420",
      change: "+8%",
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Pagos Pendientes",
      value: "23",
      change: "-5%",
      icon: CreditCard,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
    {
      title: "Productos Vendidos",
      value: "89",
      change: "+15%",
      icon: Package,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary-foreground">Dashboard</h1>
        <p className="text-primary-foreground mt-2">Resumen general del gimnasio</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="border-primary-foreground">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-primary-foreground">{stat.title}</CardTitle>
                <div className={`bg-primary-foreground p-2 rounded-lg`}>
                  <Icon className={`h-4 w-4 text-primary`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary-foreground">{stat.value}</div>
                <p className="text-xs text-primary-foreground mt-1">
                  <span className={stat.change.startsWith("+") ? "text-primary" : "text-red-600"}>
                    {stat.change}
                  </span>{" "}
                  vs mes anterior
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <Card className="border-primary-foreground">
          <CardHeader>
            <CardTitle className="text-primary-foreground">Nuevos Socios</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-accentflex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-primary-foreground">Miembro {i}</p>
                    <p className="text-sm text-primary-foreground">Se unió hace {i} días</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary-foreground">
          <CardHeader>
            <CardTitle className="text-primary-foreground">Últimos Pagos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-primary-foreground">Pago {i}</p>
                      <p className="text-sm text-primary-foreground">Hace {i} horas</p>
                    </div>
                  </div>
                  <span className="font-semibold text-primary">$120</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
