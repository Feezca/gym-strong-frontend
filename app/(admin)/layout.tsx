// app/(admin)/layout.tsx
import type React from "react"
import AdminPage from "./admin/page"


export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {


  return (
      <AdminPage>{children}</AdminPage>
  )
}
