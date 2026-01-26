// components/layout/AdminShell.tsx
import type React from "react"
import AdminSidebar from "./AdminSidebar"
export default async function AdminPage({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <div className="flex h-screen bg-background text-foreground">
      <AdminSidebar />
      <main className="flex-1 overflow-auto bg-background">
        {children}
      </main>
    </div>
  )
}
