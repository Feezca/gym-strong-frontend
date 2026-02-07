// components/layout/AdminSidebar.tsx
"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  Users,
  CreditCard,
  Package,
  LayoutDashboard,
  LogOut,
  Dumbbell,
  BookUser,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useUser } from "@/contexts/UserContext"
import { post } from "@/app/base/lib/client/base"

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/members", label: "Socios", icon: Users },
  { href: "/admin/staff", label: "Staff", icon: BookUser },
  { href: "/admin/payments", label: "Pagos", icon: CreditCard },
  { href: "/admin/products", label: "Productos", icon: Package },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    await post("/api/auth/logout",{})
    router.push("/login")
  }

  return (
    <aside className="w-64 bg-secondary flex flex-col border-r">
      {/* Header */}
      <div className="p-6 border-b">
        <p className="text-2xl font-bold text-primary flex items-center">
          <Dumbbell className="mr-2 " /><span>GymFlow</span> 
        </p>
        <p className="text-xs text-muted-foreground mt-1">
         Admin Panel v1.0 
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href)

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-4 py-3  text-sm transition-colors",
                active
                  ? "bg-primary/20 text-accent"
                  : "text-muted-foreground hover:bg-primary/10 hover:text-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t">
        <button
          onClick={handleLogout}
          className="
            flex items-center gap-3 w-full px-4 py-3 
            text-sm text-muted-foreground
            hover:bg-destructive/10 hover:text-destructive
            transition-colors
          "
        >
          <LogOut className="h-5 w-5" />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </aside>
  )
}
