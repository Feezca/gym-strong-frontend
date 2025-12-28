import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, Phone, Mail } from "lucide-react"

export default function TrainerMembersPage() {
  // TODO: Fetch from API
  const members = [
    { id: "1", name: "Juan Pérez", email: "juan@email.com", phone: "555-0101", lastWorkout: "2025-01-20" },
    { id: "2", name: "María García", email: "maria@email.com", phone: "555-0102", lastWorkout: "2025-01-19" },
    { id: "3", name: "Pedro Sánchez", email: "pedro@email.com", phone: "555-0103", lastWorkout: "2025-01-18" },
  ]

  return (
    <div className="p-4 space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-primary-foreground">Mis Socios</h2>
        <p className="text-primary-foreground mt-1">Gestiona tus clientes asignados</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-foreground" />
        <Input placeholder="Buscar socios..." className="pl-10 border-primary-foreground h-12" />
      </div>

      <div className="space-y-3">
        {members.map((member) => (
          <Card key={member.id} className="border-primary-foreground">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-12 w-12 rounded-full bg-accentflex items-center justify-center">
                  <span className="text-lg font-semibold text-primary">{member.name.charAt(0)}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-primary-foreground">{member.name}</h3>
                  <p className="text-xs text-primary-foreground">Último entreno: {member.lastWorkout}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-primary-foreground">
                  <Mail className="h-4 w-4" />
                  <span>{member.email}</span>
                </div>
                <div className="flex items-center gap-2 text-primary-foreground">
                  <Phone className="h-4 w-4" />
                  <span>{member.phone}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
