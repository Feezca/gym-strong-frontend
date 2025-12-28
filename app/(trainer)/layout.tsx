import type React from "react"
import { Users, ClipboardList, Home, LogOut } from "lucide-react"
import Link from "next/link"

export default function TrainerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      {/* Mobile-first header */}
      <header className="bg-primary primary-foreground p-4 shadow-md">
        <h1 className="text-xl font-bold">GymFlow Trainer</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-20">{children}</main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-primary-foreground shadow-lg">
        <div className="flex items-center justify-around py-2">
          <Link href="/trainer/dashboard" className="flex flex-col items-center gap-1 p-2 text-primary">
            <Home className="h-6 w-6" />
            <span className="text-xs font-medium">Inicio</span>
          </Link>
          <Link
            href="/trainer/members"
            className="flex flex-col items-center gap-1 p-2 text-primary-foreground hover:text-primary"
          >
            <Users className="h-6 w-6" />
            <span className="text-xs font-medium">Socios</span>
          </Link>
          <Link
            href="/trainer/routines"
            className="flex flex-col items-center gap-1 p-2 text-primary-foreground hover:text-primary"
          >
            <ClipboardList className="h-6 w-6" />
            <span className="text-xs font-medium">Rutinas</span>
          </Link>
          <button className="flex flex-col items-center gap-1 p-2 text-primary-foreground hover:text-red-600">
            <LogOut className="h-6 w-6" />
            <span className="text-xs font-medium">Salir</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
