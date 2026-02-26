export interface PaginatedResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  page: number
  size: number
}

export interface DataTableProps<T> {
  columns: any
  data: T[]
  totalPages: number
  page: number
  setPage: (page: number) => void
  search: string
  setSearch: (value: string) => void
  isLoading?: boolean
}