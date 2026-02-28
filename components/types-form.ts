import { z, ZodSchema } from "zod"
import { DefaultValues, FieldValues, Path } from "react-hook-form"

// Opciones para selects
export interface SelectOption {
  label: string
  value: string
}

// DEFINICIÓN BASE
interface BaseField<T extends FieldValues> {
  name: Path<T> // Restringe el nombre a las claves del esquema
  label: string
  placeholder?: string
  description?: string
  className?: string
  span?: 1 | 2 | 3 | 4
}

// TIPOS ESPECÍFICOS
interface TextField<T extends FieldValues> extends BaseField<T> {
  type: "text" | "email" | "password" | "date" | "number"
}

interface SelectField<T extends FieldValues> extends BaseField<T> {
  type: "select"
  options: SelectOption[] // Obligatorio si type es "select"
}

// UNIÓN DISCRIMINADA
export type FieldDef<T extends FieldValues> = TextField<T> | SelectField<T>

export interface FormBuilderProps<T extends FieldValues> {
  title?: string,
  columns?: 1|2|3|4 
  className?: string
  schema: ZodSchema<T>
  fields: FieldDef<T>[] // Array de campos fuertemente tipados
  endpoint?: string // Opcional si quieres manejar el submit manualmente
  method?: "POST" | "PUT"
  defaultValues?: DefaultValues<T>
  onSuccess?: (data: any) => void
  onError?: (error: unknown) => void
  submitLabel?: string
  successPath?: string
}