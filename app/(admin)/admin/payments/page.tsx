import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DollarSign, Download } from "lucide-react"

export default function PaymentsPage() {
  // TODO: Fetch from API
  const payments = [
    { id: "1", memberName: "Juan Pérez", amount: 120, date: "2025-01-15", status: "paid", method: "Tarjeta" },
    { id: "2", memberName: "María García", amount: 80, date: "2025-01-14", status: "paid", method: "Efectivo" },
    { id: "3", memberName: "Carlos López", amount: 120, date: "2025-01-10", status: "overdue", method: "Tarjeta" },
    { id: "4", memberName: "Ana Martínez", amount: 80, date: "2025-01-12", status: "pending", method: "Transferencia" },
  ]

  const getStatusBadge = (status: string) => {
    const variants = {
      paid: { label: "Pagado", variant: "default" as const },
      pending: { label: "Pendiente", variant: "secondary" as const },
      overdue: { label: "Vencido", variant: "destructive" as const },
    }
    return variants[status as keyof typeof variants]
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-primary-foreground">Pagos</h1>
          <p className="text-muted-foreground font-medium text-sm mt-2">Gestiona los pagos de membresías</p>
        </div>
        <Button variant="outline" className="border-primary text-primary bg-transparent">
          <Download className="h-4 w-4 mr-2" />
          Exportar
        </Button>
      </div>

      <Card >
        <CardHeader>
          <CardTitle className="text-primary-foreground">Historial de Pagos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-primary-foreground">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-primary-foreground">Socio</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-primary-foreground">Monto</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-primary-foreground">Fecha</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-primary-foreground">Método</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-primary-foreground">Estado</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-primary-foreground">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => {
                  const status = getStatusBadge(payment.status)
                  return (
                    <tr key={payment.id} className="border-b border-primary-foreground hover:bg-muted-foreground/20 transition-colors">
                      <td className="py-4 px-4">
                        <span className="font-medium text-primary-foreground">{payment.memberName}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="flex items-center gap-1 font-semibold text-primary">
                          <DollarSign className="h-4 w-4" />
                          {payment.amount}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-primary-foreground">{payment.date}</td>
                      <td className="py-4 px-4 text-primary-foreground">{payment.method}</td>
                      <td className="py-4 px-4">
                        <Badge variant={status.variant}>{status.label}</Badge>
                      </td>
                      <td className="py-4 px-4">
                        <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                          Ver Detalle
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
