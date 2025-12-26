import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Mail, Phone } from "lucide-react"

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
  ]

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Socios</h1>
          <p className="text-neutral-600 mt-2">Gestiona los miembros del gimnasio</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
          <Plus className="h-4 w-4 mr-2" />
          Agregar Socio
        </Button>
      </div>

      <Card className="border-neutral-200">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <Input placeholder="Buscar socios..." className="pl-10 border-neutral-200" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {members.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center">
                    <span className="text-lg font-semibold text-emerald-600">{member.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900">{member.name}</h3>
                    <div className="flex items-center gap-4 mt-1 text-sm text-neutral-600">
                      <span className="flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {member.email}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {member.phone}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={member.status === "active" ? "default" : "secondary"}>
                    {member.status === "active" ? "Activo" : "Inactivo"}
                  </Badge>
                  <span className="text-sm font-medium text-neutral-700">{member.membershipType}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 bg-transparent"
                  >
                    Ver Detalles
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
