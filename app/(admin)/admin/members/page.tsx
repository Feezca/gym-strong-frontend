
import { get } from "@/app/base/lib/client/base";
import { ServerPage } from "@/app/base/models/base-definitions";
import { Button } from "@/components/ui/button";
import { Member } from "@/lib/types";
import { Plus } from "lucide-react";
import Link from "next/link";
import { EneCellDef, EneTable } from "@/components/table/enetable";
;

type PageProps = {
    searchParams:Record<string, any>;
};

export default async function MembersPage({ searchParams }: PageProps) {
    
    const response = (
            await get(`/api/member/search`, {
                ...searchParams,
                page: searchParams?.page ?? "0",
                size: searchParams?.size ?? "10",
            })
        ).data as ServerPage<Member>;
        

    const columns: EneCellDef[] = [
        { id: "name", header: "Nombre", first: { type: "text", accessor: "name" } },
        { id: "email", header: "Email", first: { type: "text", accessor: "email" } },
        { id: "phone", header: "Teléfono", first: { type: "text", accessor: "phone" } },
        {
            id: "status",
            header: "Estado",
            first: { type: "badge", accessor: "status",},
            variant: { active: "default", inactive: "secondary" },
        },
        {
            id: "membershipType",
            header: "Tipo de Membresía",
            first: { type: "text", accessor: "membershipType" },
        }
    ];

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-semibold text-primary">
                        Socios
                    </h1>
                    <p className="text-muted-foreground text-sm font-medium mt-2">
                        Gestiona los miembros del gimnasio
                    </p>
                </div>
                <Button
                    className="bg-primary rounded-none hover:bg-primary/30 font-medium text-secondary"
                >
                  <Link href="/admin/members/new" className="flex items-center">  
                    <Plus className="h-4 w-4 mr-2" />
                    <span>Agregar Socio</span>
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
    );
}
