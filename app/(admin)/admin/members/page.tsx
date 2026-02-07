
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Mail, Phone } from "lucide-react";
import { ColumnDef } from "@/components/types-table";
import { TableCustom } from "@/components/custom-table";
import MembersTable from "./table";
import { Member } from "@/lib/types";
import Link from "next/link";

export default function MembersPage() {
    // TODO: Fetch from API: const members = await get<Member[]>('/api/members');
    const members = [
        {
            id: "1",
            name: "Juan Pérez",
            email: "juan@email.com",
            phone: "555-0101",
            status: "active",
            membershipType: "Premium",
        },
        {
            id: "2",
            name: "María García",
            email: "maria@email.com",
            phone: "555-0102",
            status: "active",
            membershipType: "Básico",
        },
        {
            id: "3",
            name: "Carlos López",
            email: "carlos@email.com",
            phone: "555-0103",
            status: "inactive",
            membershipType: "Premium",
        },
    ];

    const columns: ColumnDef[] = [
        { id: "name", header: "Nombre", accessor: "name", type: "text" },
        { id: "email", header: "Email", accessor: "email", type: "text" },
        { id: "phone", header: "Teléfono", accessor: "phone", type: "text" },
        {
            id: "status",
            header: "Estado",
            accessor: "status",
            type: "badge",
            variant: { active: "default", inactive: "secondary" },
        },
        {
            id: "membershipType",
            header: "Tipo de Membresía",
            accessor: "membershipType",
            type: "text",
        },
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
           <MembersTable columns={columns} data={members as Member[]} title="Socios" />
        </div>
    );
}
