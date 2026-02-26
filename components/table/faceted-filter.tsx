import * as React from "react"
import { Column } from "@tanstack/react-table"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { CheckIcon, PlusCircleIcon } from "lucide-react"

interface DataTableFacetedFilterProps<TData, TValue> {
    column?: Column<TData, TValue>
    title?: string
    options: {
        label: string
        value: string
        icon?: React.ComponentType<{ className?: string }>
        color?: string
    }[];
    single?: boolean;
    name?: string;
}

export function DataTableFacetedFilter<TData, TValue>({
    column,
    title,
    options,
    single,
    name
}: DataTableFacetedFilterProps<TData, TValue>) {
    const facets = column?.getFacetedUniqueValues()
    const selectedValues = new Set(column?.getFilterValue() as string[])

    // soporte para actualizar filtro desde url
    const params = useSearchParams();
    useEffect(() => {
        if (name) {
            const p = params.get(name);
            if (p) {
                const listValues = new Set(p.split(","))
                const listOptionsSelected = options.filter((i) => listValues.has(i.value.toString()) && !selectedValues.has(i.value))
                if (listOptionsSelected.length > 0) {
                    for (let option of listOptionsSelected) {
                        selectedValues.add(option.value)
                        const filterValues = Array.from(selectedValues)
                        column?.setFilterValue(
                            filterValues.length ? filterValues : undefined
                        )
                    }
                }
            }
        }
    },[params])

    const [open, setOpen] = React.useState(false)

    const handleKeyDown = (event: React.KeyboardEvent) => {
        console.log("Tecla presionada:", event.key);

        // Aquí puedes manejar las teclas específicas
        if (event.key === "Escape") {
            setOpen(false); // Ejemplo: cerrar el popover al presionar "Escape"
        }
    };

    return (
        <Popover modal onOpenChange={setOpen} open={open}>
            <PopoverTrigger asChild tabIndex={-1}
                onKeyDown={handleKeyDown}>
                <Button variant="outline" size="sm" className="h-8 border-dashed" tabIndex={-1}>
                    <PlusCircleIcon className="mr-2 h-4 w-4" tabIndex={-1} />
                    {title}
                    {selectedValues?.size > 0 && (
                        <>
                            <Separator orientation="vertical" className="mx-2 h-4" tabIndex={-1} />
                            <Badge
                                tabIndex={-1}
                                variant="secondary"
                                className="rounded-sm px-1 font-normal lg:hidden"
                            >
                                {selectedValues.size}
                            </Badge>
                            <div className="hidden space-x-1 lg:flex">
                                {selectedValues.size > 2 ? (
                                    <Badge
                                        tabIndex={-1}
                                        variant="secondary"
                                        className="rounded-sm px-1 font-normal"
                                    >
                                        {selectedValues.size} seleccionado
                                    </Badge>
                                ) : (
                                    options
                                        .filter((option) => selectedValues.has(option.value))
                                        .map((option) => (
                                            <Badge
                                                tabIndex={-1}
                                                variant="secondary"
                                                key={option.value}
                                                className="rounded-sm px-1 font-normal"
                                            >
                                                {option.label}
                                            </Badge>
                                        ))
                                )}
                            </div>
                        </>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent
                tabIndex={-1}
                className="w-[200px] p-0 z-50"
                align="start"
                sideOffset={4} // Ajuste opcional para dar espacio entre el trigger y el contenido
            >
                <Command tabIndex={-1}>
                    <CommandInput placeholder={title} tabIndex={-1} />
                    <CommandList tabIndex={-1}>
                        <CommandEmpty tabIndex={-1}>No se encontraron resultados.</CommandEmpty>
                        <CommandGroup tabIndex={-1}>
                            {options.length > 0 && options.map((option) => {
                                const isSelected = selectedValues.has(option.value)

                                return (
                                    <CommandItem
                                        tabIndex={-1}
                                        key={option.value}
                                        onSelect={() => {
                                            if (isSelected) {
                                                if (single) {
                                                    selectedValues.clear();
                                                } else {
                                                    selectedValues.delete(option.value)
                                                }
                                            } else {
                                                if (single) {
                                                    selectedValues.clear();
                                                }
                                                selectedValues.add(option.value)
                                            }

                                            // console.log(selectedValues)
                                            const filterValues = Array.from(selectedValues)
                                            column?.setFilterValue(
                                                filterValues.length ? filterValues : undefined
                                            )
                                        }}
                                        className={`${option.color ? 'flex justify-between' : 'flex justify-start'}`}
                                    >
                                        <div className="flex items-center">
                                            <div
                                                className={cn(
                                                    "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                                                    isSelected
                                                        ? "bg-primary text-primary-foreground"
                                                        : "opacity-50 [&_svg]:invisible"
                                                )}
                                            >
                                                <CheckIcon className={cn("h-4 w-4")} tabIndex={-1} />
                                            </div>
                                            {option.icon && (
                                                <option.icon className="mr-2 h-4 w-4 text-muted-foreground" />
                                            )}
                                            <span>{option.label}</span>
                                            {facets?.get(option.value) && (
                                                <span className="ml-auto flex h-4 w-4 items-center justify-center font-mono text-xs">
                                                    {facets.get(option.value)}
                                                </span>
                                            )}
                                        </div>
                                        {option.color && (
                                            <span
                                                style={{
                                                    backgroundColor: option.color
                                                }}
                                                className="h-4 w-12 rounded-md ml-2"
                                            />
                                        )}
                                    </CommandItem>
                                )
                            })}
                        </CommandGroup>
                        {selectedValues.size > 0 && (
                            <>
                                <CommandSeparator tabIndex={-1} />
                                <CommandGroup tabIndex={-1}>
                                    <CommandItem
                                        tabIndex={-1}
                                        onSelect={() => column?.setFilterValue(undefined)}
                                        className="justify-center text-center"
                                    >
                                        Limpiar Filtros
                                    </CommandItem>
                                </CommandGroup>
                            </>
                        )}
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}