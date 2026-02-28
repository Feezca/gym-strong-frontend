"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldValues } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"; // Componentes estandar de Shadcn
import { FormBuilderProps } from "./types-form";
import { cn } from "@/lib/utils";
import { post, put } from "@/app/base/lib/client/base";
import { useRouter } from "next/navigation";

// Ajusta tu path de importación

export function FormBuilder<T extends FieldValues>({
    title,
    columns,
    className,
    schema,
    fields,
    endpoint,
    method ,
    defaultValues,
    onSuccess,
    onError,
    submitLabel = "Guardar",
    successPath
}: FormBuilderProps<T>) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    // Inicializar hook form
    const form = useForm<T>({
        resolver: zodResolver(schema),
        defaultValues,
    });

    const onSubmit = async (values: T) => {
        // Si no hay endpoint, quizás quieras pasar la data al padre directamente
        if (!endpoint) {
            onSuccess?.(values);
            return;
        }

        setLoading(true);
        try {
            const res = method == "POST" ? await post(endpoint, values) : await put(endpoint, values);
            console.log("res",res)

            if (!res.ok) {
                 throw new Error(
                    res.error?.message || "Error al enviar formulario",
                );
            }

            const data = res.data;
            onSuccess?.(data);
            if(successPath){
                router.push(successPath)
            }
        } catch (error) {
            console.error(error);
            onError?.(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={cn("mt-8 mx-4", className)}>
            {title && <h2 className="mb-4 text-2xl font-bold">{title}</h2>}
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                >
                    <div
                        className={cn(
                            "grid grid-cols-1 gap-4",
                            columns && `grid-cols-${columns}`,
                        )}
                    >
                        {fields.map((fieldDef) => (
                            <FormField
                                key={fieldDef.name}
                                control={form.control}
                                name={fieldDef.name}
                                render={({ field }) => (
                                    <FormItem
                                        className={cn(
                                            fieldDef.className,
                                            fieldDef.span &&
                                                `col-span-${fieldDef.span}`,
                                        )}
                                    >
                                        <FormLabel className="text-xs font-light">
                                            {fieldDef.label}
                                        </FormLabel>
                                        <FormControl>
                                            {/* RENDERIZADO CONDICIONAL SEGÚN EL TIPO */}
                                            {fieldDef.type === "select" ? (
                                                <Select
                                                    onValueChange={
                                                        field.onChange
                                                    }
                                                    defaultValue={field.value}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue
                                                            placeholder={
                                                                fieldDef.placeholder ?? "Selecciona una opción"
                                                            }
                                                        />
                                                    </SelectTrigger>
                                                    <SelectContent className="mt-8 bg-background">
                                                        {fieldDef.options.map(
                                                            (opt) => (
                                                                <SelectItem
                                                                    key={
                                                                        opt.value
                                                                    }
                                                                    value={
                                                                        opt.value
                                                                    }
                                                                >
                                                                    {opt.label}
                                                                </SelectItem>
                                                            ),
                                                        )}
                                                    </SelectContent>
                                                </Select>
                                            ) : (
                                                <Input
                                                    type={fieldDef.type}
                                                    placeholder={
                                                        fieldDef.placeholder
                                                    }
                                                    {...field}
                                                    // 👇 ARREGLO AQUÍ: Forzar string vacío si llega undefined/null
                                                    value={field.value ?? ""}
                                                    onChange={(e) => {
                                                        const val =
                                                            e.target.value;
                                                        if (
                                                            fieldDef.type ===
                                                            "number"
                                                        ) {
                                                            field.onChange(
                                                                val === ""
                                                                    ? ""
                                                                    : Number(
                                                                          val,
                                                                      ),
                                                            );
                                                        } else {
                                                            field.onChange(val);
                                                        }
                                                    }}
                                                />
                                            )}
                                        </FormControl>

                                        {fieldDef.description && (
                                            <FormDescription>
                                                {fieldDef.description}
                                            </FormDescription>
                                        )}
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        ))}
                    </div>
                    <Button
                        variant="link"
                        onClick={() => console.log(form.getValues)}
                    >
                        debug
                    </Button>
                    <Button
                        type="submit"
                        className="rounded-none"
                        disabled={loading}
                    >
                        {loading ? "Cargando..." : submitLabel}
                    </Button>
                </form>
            </Form>
        </div>
    );
}
