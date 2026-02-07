// components/table-custom.tsx
"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"
import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { ColumnDef, TableAction } from "./types-table"

interface TableCustomProps<T> {
  title: string
  columns: ColumnDef<T>[]
  data: T[]
  actions?: TableAction<T>[]
  pageSize?: number
}

export function TableCustom<T>({
  title,
  columns,
  data,
  actions,
  pageSize = 5,
}: TableCustomProps<T>) {
  const [page, setPage] = useState(1)

  const visibleColumns = columns.filter(c => c.type !== "hidden")

  const totalPages = Math.ceil(data.length / pageSize)
  const paginatedData = data.slice(
    (page - 1) * pageSize,
    page * pageSize
  )

  return (
    <div className="space-y-4">
      {/* HEADER */}
      <div className="flex items-center justify-between border-b border-primary/20 pb-2">
        <h2 className="text-xl font-black italic tracking-tighter uppercase flex items-center gap-2">
          <span className="w-1 h-5 bg-primary"></span>
          {title}
        </h2>
      </div>

      {/* TABLE */}
      <div className="border border-primary/20 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-primary text-secondary-foreground">
              {visibleColumns.map(col => (
                <TableHead
                  key={col.id}
                  className="p-4 text-xs font-black uppercase tracking-widest text-secondary"
                >
                  {col.header}
                </TableHead>
              ))}

              {actions && (
                <TableHead className="p-4 text-right text-xs font-black uppercase tracking-widest text-secondary">
                  Actions
                </TableHead>
              )}
            </TableRow>
          </TableHeader>

          <TableBody className="bg-black/40">
            {paginatedData.map((row, rowIndex) => (
              <TableRow
                key={rowIndex}
                className="border-b border-primary/10 hover:bg-primary/5 transition-colors"
              >
                {visibleColumns.map(col => {
                  const rawValue = row[col.accessor as keyof T]
                  const value = col.transform
                    ? col.transform(rawValue, row)
                    : rawValue

                  if (col.type === "badge") {
                    const variant =
                      col.variant?.[String(rawValue).toLowerCase()] ??
                      "default"

                    return (
                      <TableCell key={col.id} className="p-4 text-right">
                        <Badge variant={variant}>
                          {String(rawValue).toUpperCase()}
                        </Badge>
                      </TableCell>
                    )
                  }

                  return (
                    <TableCell
                      key={col.id}
                      className="p-4 text-sm font-bold uppercase tracking-tight"
                    >
                      {value as any}
                    </TableCell>
                  )
                })}

                {actions && (
                  <TableCell className="p-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {actions.map(action => (
                          <DropdownMenuItem
                            key={action.label}
                            onClick={() => action.onClick(row)}
                          >
                            {action.label}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-end gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={page === 1}
          onClick={() => setPage(p => p - 1)}
        >
          Prev
        </Button>
        <span className="text-xs font-mono">
          {page} / {totalPages}
        </span>
        <Button
          variant="outline"
          size="sm"
          disabled={page === totalPages}
          onClick={() => setPage(p => p + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  )
}
