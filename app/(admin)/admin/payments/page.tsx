import { get } from "@/app/base/lib/client/base"
import { ServerPage } from "@/app/base/models/base-definitions"
import { EneCellDef, EneTable } from "@/components/table/enetable"
import { ColumnDef } from "@/components/types-table"
import { Button } from "@/components/ui/button"
import { Payment } from "@/lib/types"
import { Plus } from "lucide-react"
import Link from "next/link"


type PageProps = {
    searchParams:Record<string, any>;
};
export default async function PaymentsPage({ searchParams }: PageProps) {
  
  
  const response = (await get(`/api/payment/search`, {
    ...searchParams,
    page: "0",
    size: "10"})).data as ServerPage<Payment>;


  const columns: EneCellDef[]=[
    { id: "id", accessor: "id", type: "hidden" },
    { id: "memberName", header: "Socio",first: {type: "text",accessor: "member.name"} },
    { id: "amount", header: "Monto", first: { type: "text", accessor: "amount" } },
    { id: "date", header: "Fecha",  first: { type: "text", accessor: "date" } },
    { id: "method", header: "Método", first: { type: "text", accessor: "method" } },
    { id: "status", header: "Estado", first: { type: "badge", accessor: "status" },
      variant: { paid: "default", pending: "outline", overdue: "destructive" } },
  ]

  return (
     <div className="p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-semibold text-primary">
                        Pagos
                    </h1>
                    <p className="text-muted-foreground text-sm font-medium mt-2">
                        Detalles de los pagos realizados por los socios
                    </p>
                </div>
                <Button
                    className="bg-primary rounded-none hover:bg-primary/30 font-medium text-secondary"
                >
                  <Link href="/admin/payments/new" className="flex items-center">  
                    <Plus className="h-4 w-4 mr-2" />
                    <span>Registrar pago</span>
                  </Link>
                </Button>
            </div>
           <EneTable
                columns={columns}
                data={response.content ?? []}
                filters={[]}
                pageInfo={response}
            />
        </div>
  )
}
