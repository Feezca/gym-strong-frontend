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
          <h1 className="text-3xl font-bold text-neutral-900">Pagos</h1>
          <p className="text-neutral-600 mt-2">Gestiona los pagos de membresías</p>
        </div>
        <Button variant="outline" className="border-emerald-200 text-emerald-700 bg-transparent">
          <Download className="h-4 w-4 mr-2" />
          Exportar
        </Button>
      </div>

      <Card className="border-neutral-200">
        <CardHeader>
          <CardTitle className="text-neutral-900">Historial de Pagos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">Socio</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">Monto</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">Fecha</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">Método</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">Estado</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => {
                  const status = getStatusBadge(payment.status)
                  return (
                    <tr key={payment.id} className="border-b border-neutral-100 hover:bg-neutral-50">
                      <td className="py-4 px-4">
                        <span className="font-medium text-neutral-900">{payment.memberName}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="flex items-center gap-1 font-semibold text-emerald-600">
                          <DollarSign className="h-4 w-4" />
                          {payment.amount}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-neutral-700">{payment.date}</td>
                      <td className="py-4 px-4 text-neutral-700">{payment.method}</td>
                      <td className="py-4 px-4">
                        <Badge variant={status.variant}>{status.label}</Badge>
                      </td>
                      <td className="py-4 px-4">
                        <Button variant="ghost" size="sm" className="text-emerald-600 hover:text-emerald-700">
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
