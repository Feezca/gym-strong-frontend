import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DollarSign, Download } from "lucide-react"
import { ColumnDef } from "@/components/types-table"
import PaymentsTable from "./table"

export default function PaymentsPage() {
  // TODO: Fetch from API
  const payments = [
    { id: "1", memberName: "Juan Pérez", amount: 120, date: "2025-01-15", status: "paid", method: "Tarjeta" },
    { id: "2", memberName: "María García", amount: 80, date: "2025-01-14", status: "paid", method: "Efectivo" },
    { id: "3", memberName: "Carlos López", amount: 120, date: "2025-01-10", status: "overdue", method: "Tarjeta" },
    { id: "4", memberName: "Ana Martínez", amount: 80, date: "2025-01-12", status: "pending", method: "Transferencia" },
  ]

  const columns: ColumnDef[]=[
    { id: "id", accessor: "id", type: "hidden" },
    { id: "memberName", header: "Socio", accessor: "memberName", type: "text" },
    { id: "amount", header: "Monto", accessor: "amount", type: "text" },
    { id: "date", header: "Fecha", accessor: "date", type: "text" },
    { id: "method", header: "Método", accessor: "method", type: "text" },
    { id: "status", header: "Estado", accessor: "status", type: "badge",
      variant: { paid: "default", pending: "outline", overdue: "destructive" } },
  ]

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-primary">Pagos</h1>
          <p className="text-muted-foreground font-medium text-sm mt-2">Gestiona los pagos de membresías</p>
        </div>
        <Button variant="outline" className="border-primary text-primary bg-transparent">
          <Download className="h-4 w-4 mr-2" />
          Exportar
        </Button>
      </div>
      <PaymentsTable columns={columns} data={payments} title="Historial de Pagos" />
    </div>
  )
}
