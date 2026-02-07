"use client";
import { FormBuilder } from "@/components/form-builder";
import { FieldDef } from "@/components/types-form";
import z from "zod";

export default function Form() {
    const schema = z.object({
        name: z.string().min(3),
        email: z.string().email(),
        phone: z.string().optional(),
        joinDate: z.string(),
    });
    type UserFormValues = z.infer<typeof schema>;

    const fields: FieldDef<UserFormValues>[] = [
        {
            name: "name",
            label: "Nombre completo",
            type: "text",
            placeholder: "Juan Pérez",
        },
        {
            name: "email",
            label: "Correo electrónico",
            type: "text",
            placeholder: "juan@ejemplo.com",
        },
        {
            name: "phone",
            label: "Teléfono",
            type: "text",
            placeholder: "341-555-1234",
        },
        {
            name: "joinDate",
            label: "Fecha de ingreso",
            type: "date",
        },
    ];

    return (
        <div>
            <FormBuilder
                title="Nuevo socio"
                className="max-w-1/3"
                columns={3}
                schema={schema}
                fields={fields}
                endpoint="/api/admin/members"
                method="POST"
                onSuccess={() => console.log("saved")}
            />
        </div>
    );
}
