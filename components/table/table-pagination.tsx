
  import { Table } from "@tanstack/react-table"
  
  import { Button } from "@/components/ui/button" 
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from  "@/components/ui/select"
import React from "react"
import { ArrowLeftIcon, ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
  
  interface DataTablePaginationProps<TData> {
    table: Table<TData>,
    hidePageSizeSelector?: boolean
  }
  
  export function DataTablePagination<TData>({
    table,
    hidePageSizeSelector
  }: DataTablePaginationProps<TData>) {


    const [open, setOpen] = React.useState(false)
    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (event.key === "Escape") {
          setOpen(false);
      }
  };

    return (
      <div className="flex items-center justify-between px-2" >
        <div className="flex-1 text-sm text-muted-foreground hidden md:block">
          {table.getFilteredSelectedRowModel().rows.length} de{" "}
          {table.getFilteredRowModel().rows.length} renglones seleccionados.
        </div>
        {!hidePageSizeSelector && <div className="flex items-center space-x-6 lg:space-x-8">
          <div className="flex items-center space-x-2">
            <p className="text-sm font-medium">Renglones por página</p>
            <Select open={open} onOpenChange={setOpen}
              value={`${table.getState().pagination.pageSize}`}
              onValueChange={(value) => {
                table.setPageSize(Number(value))
              }}
            >
              <SelectTrigger className="h-8 w-[70px]" tabIndex={-1} onKeyDown={handleKeyDown}>
                <SelectValue placeholder={table.getState().pagination.pageSize} />
              </SelectTrigger>
              <SelectContent side="top">
                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                  <SelectItem key={pageSize} value={`${pageSize}`} tabIndex={-1}>
                    {pageSize}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex w-fit items-center justify-center text-sm font-medium">
            Página {table.getState().pagination.pageIndex + 1} de{" "}
            {table.getPageCount()}
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={(event) => {
                event.preventDefault();
                table.setPageIndex(0);
              }}
              disabled={!table.getCanPreviousPage()}
              tabIndex={-1}
            >
              <span className="sr-only">Go to first page</span>
              <ArrowLeftIcon className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              onClick={(event) => {
                event.preventDefault();
                table.previousPage();
              }}
              disabled={!table.getCanPreviousPage()}
              tabIndex={-1}
            >
              <span className="sr-only">Go to previous page</span>
              <ChevronLeftIcon className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              onClick={(event) => {
                event.preventDefault();
                table.nextPage();
              }}
              disabled={!table.getCanNextPage()}
              tabIndex={-1}
            >
              <span className="sr-only">Go to next page</span>
              <ChevronRightIcon className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={(event) => {
                event.preventDefault();
                table.setPageIndex(table.getPageCount() - 1);
              }}
              disabled={!table.getCanNextPage()}
              tabIndex={-1}
            >
              <span className="sr-only">Go to last page</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>}
      </div>
    )
  }