import { get } from "@/app/base/lib/client/base";
import { ServerPage } from "@/app/base/models/base-definitions";
import { EneCellDef, EneTable } from "@/components/table/enetable";
import { Button } from "@/components/ui/button";
import { User } from "@/lib/types";
import { Plus } from "lucide-react";
import Link from "next/link";

interface PageProps {
    searchParams: Record<string, any>;
}

export default async function StaffPage({ searchParams }: PageProps) {
    const response = (
        await get(`/api/admin/staff/search`, {
            ...searchParams,
            page: searchParams?.page ?? "0",
            size: searchParams?.size ?? "10",
        })
    ).data as ServerPage<User>;
    

    const columns: EneCellDef[] = [
        {
            id: "name",
            header: "Nombre",
            first: {
                type: "text",
                accessor: "name",
            },
        },
        {
            id: "email",
            header: "Email",
            first: {
                type: "text",
                accessor: "email",
            },
        },
        {
            id: "role",
            header: "Rol",
            first: {
                type: "text",
                accessor: "role",
            },
        },
        {
            id: "active",
            header: "Activo",
            first: {
                type: "badge",
                accessor: "active",
            },
        },
    ];

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-semibold text-primary">
                        Staff
                    </h1>
                    <p className="text-muted-foreground text-sm font-medium mt-2">
                        Gestiona el personal del gimnasio
                    </p>
                </div>
                <Button className="bg-primary rounded-none hover:bg-primary/30 font-medium text-secondary">
                    <Link href="/admin/staff/new" className="flex items-center">
                        <Plus className="h-4 w-4 mr-2" />
                        <span>Agregar Staff</span>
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
