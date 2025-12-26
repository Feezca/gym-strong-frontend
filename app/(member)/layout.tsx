import type React from "react"
import { Dumbbell, TrendingUp, User, Home } from "lucide-react"
import Link from "next/link"

export default function MemberLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col h-screen bg-neutral-50">
      {/* Mobile-first header */}
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-4 shadow-md">
        <h1 className="text-xl font-bold">Mi Entrenamiento</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-20">{children}</main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 shadow-lg">
        <div className="flex items-center justify-around py-2">
          <Link href="/member/routine" className="flex flex-col items-center gap-1 p-2 text-emerald-600">
            <Home className="h-6 w-6" />
            <span className="text-xs font-medium">Inicio</span>
          </Link>
          <Link
            href="/member/routine"
            className="flex flex-col items-center gap-1 p-2 text-neutral-600 hover:text-emerald-600"
          >
            <Dumbbell className="h-6 w-6" />
            <span className="text-xs font-medium">Rutina</span>
          </Link>
          <Link
            href="/member/progress"
            className="flex flex-col items-center gap-1 p-2 text-neutral-600 hover:text-emerald-600"
          >
            <TrendingUp className="h-6 w-6" />
            <span className="text-xs font-medium">Progreso</span>
          </Link>
          <Link
            href="/member/profile"
            className="flex flex-col items-center gap-1 p-2 text-neutral-600 hover:text-emerald-600"
          >
            <User className="h-6 w-6" />
            <span className="text-xs font-medium">Perfil</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
