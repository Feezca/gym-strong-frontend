// types/table.ts
import { ReactNode } from "react"

export type ColumnType = "text" | "badge" | "hidden" | "actions"

export type BadgeVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline"

export interface ColumnDef<T = any> {
  id: string
  header?: string
  accessor: keyof T | string
  type: ColumnType
  transform?: (value: any, row: T) => ReactNode
  variant?: Record<string, BadgeVariant>
}

export interface TableAction<T> {
  label: string
  onClick: (row: T) => void
}
