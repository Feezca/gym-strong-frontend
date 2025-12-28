import type React from "react"
import {
  Users,
  CreditCard,
  Package,
  LayoutDashboard,
  LogOut,
} from "lucide-react"
import Link from "next/link"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const navItems = [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/members", label: "Socios", icon: Users },
    { href: "/admin/payments", label: "Pagos", icon: CreditCard },
    { href: "/admin/products", label: "Productos", icon: Package },
  ]

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar text-sidebar-primary-foreground flex flex-col border-r border-accent">
        <div className="p-6 border-b border-accent">
          <h1 className="text-2xl text-accent font-bold tracking-tight">
            GymFlow Admin
          </h1>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="
                  flex items-center gap-3 px-4 py-3 rounded-lg
                  text-accent
                  hover:bg-accent/20
                  hover:text-sidebar-foreground
                  transition-colors
                "
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-accent">
          <button
            className="
              flex items-center gap-3 px-4 py-3 rounded-lg w-full
              text-sidebar-foreground/90
              hover:bg-sidebar-accent
              hover:text-sidebar-foreground
              transition-colors
            "
          >
            <LogOut className="h-5 w-5" />
            <span className="font-medium">Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-background">
        {children}
      </main>
    </div>
  )
}
