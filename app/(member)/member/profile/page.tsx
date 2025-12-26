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
      <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50">
        <CardContent className="p-6 text-center">
          <div className="h-24 w-24 rounded-full bg-emerald-600 flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl font-bold text-white">{member.name.charAt(0)}</span>
          </div>
          <h2 className="text-2xl font-bold text-emerald-900">{member.name}</h2>
          <p className="text-emerald-700 mt-1">Miembro {member.membershipType}</p>
        </CardContent>
      </Card>

      <Card className="border-neutral-200">
        <CardHeader>
          <CardTitle className="text-neutral-900">Información Personal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-neutral-100 flex items-center justify-center">
              <Mail className="h-5 w-5 text-neutral-600" />
            </div>
            <div>
              <p className="text-xs text-neutral-600">Email</p>
              <p className="font-medium text-neutral-900">{member.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-neutral-100 flex items-center justify-center">
              <Phone className="h-5 w-5 text-neutral-600" />
            </div>
            <div>
              <p className="text-xs text-neutral-600">Teléfono</p>
              <p className="font-medium text-neutral-900">{member.phone}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-neutral-100 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-neutral-600" />
            </div>
            <div>
              <p className="text-xs text-neutral-600">Miembro desde</p>
              <p className="font-medium text-neutral-900">{member.joinDate}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-neutral-200">
        <CardHeader>
          <CardTitle className="text-neutral-900">Membresía</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
            <div className="flex items-center gap-3">
              <CreditCard className="h-5 w-5 text-emerald-600" />
              <div>
                <p className="text-xs text-emerald-700">Próximo pago</p>
                <p className="font-semibold text-emerald-900">{member.nextPayment}</p>
              </div>
            </div>
            <span className="text-lg font-bold text-emerald-600">$120</span>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-2">
        <Button
          variant="outline"
          className="w-full border-emerald-200 text-emerald-700 hover:bg-emerald-50 bg-transparent"
        >
          <UserIcon className="h-4 w-4 mr-2" />
          Editar Perfil
        </Button>
        <Button variant="outline" className="w-full border-red-200 text-red-600 hover:bg-red-50 bg-transparent">
          <LogOut className="h-4 w-4 mr-2" />
          Cerrar Sesión
        </Button>
      </div>
    </div>
  )
}
