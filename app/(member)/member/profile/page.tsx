import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, Calendar, CreditCard, UserIcon, LogOut } from "lucide-react"

export default function MemberProfilePage() {
  // TODO: Fetch from API
  const member = {
    name: "Juan Pérez",
    email: "juan@email.com",
    phone: "555-0101",
    membershipType: "Premium",
    joinDate: "2024-06-15",
    nextPayment: "2025-02-01",
  }

  return (
    <div className="p-4 space-y-4">
      {/* <Card className="bg-card">
        <CardContent className="p-6 text-center">
          <div className="h-24 w-24 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl font-bold primary-foreground">{member.name.charAt(0)}</span>
          </div>
          <h2 className="text-2xl font-bold text-primary">{member.name}</h2>
          <p className="text-primary mt-1">Miembro {member.membershipType}</p>
        </CardContent>
      </Card> */}
  
      <div className="mb-8">
        <p className="text-2xl font-semibold text-primary-foreground">Perfil</p>
        <p className="text-muted-foreground font-medium text-sm mt-2">Tus datos de usuario</p>
      </div>
      <Card  >
        <CardHeader>
          <CardTitle className="text-primary-foreground">Información Personal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-primary">Email</p>
              <p className="font-medium text-primary-foreground">{member.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
              <Phone className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-primary">Teléfono</p>
              <p className="font-medium text-primary-foreground">{member.phone}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-primary">Miembro desde</p>
              <p className="font-medium text-primary-foreground">{member.joinDate}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card >
        <CardHeader>
          <CardTitle className="text-primary-foreground">Membresía</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3  rounded-lg">
            <div className="flex items-center gap-3">
              <CreditCard className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-primary">Próximo pago</p>
                <p className="font-semibold text-primary">{member.nextPayment}</p>
              </div>
            </div>
            <span className="text-lg font-bold text-primary">$120</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
